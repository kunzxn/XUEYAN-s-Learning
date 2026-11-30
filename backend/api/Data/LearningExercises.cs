public sealed partial class LearningRepository {
 // Dạng bài + phương án cho tối đa 20 từ trong phiên. Phương án nhiễu lấy cùng cấp HSK, ưu tiên từ có chung chữ Hán
 // với đáp án (ví dụ 安排/安全) và độ dài gần nhau, để bài chọn không đoán được chỉ bằng loại trừ.
 public async Task<object> Exercises(Actor actor,string ids){
  var values=(ids??"").Split(',');
  if(values.Length is <1 or >20||values.Any(v=>!long.TryParse(v,out var id)||id<=0)||values.Distinct().Count()!=values.Length)throw new ApiError(400,"Danh sách thẻ không hợp lệ.");
  await using var c=await db.Open(actor);
  var progress=(await Database.Query(c,"""
   SELECT p.WordId,p.Repetitions,
    (SELECT TOP(1) e.Rating FROM learning.ReviewEvents e WHERE e.UserId=@user AND e.WordId=p.WordId ORDER BY e.ReviewedAt DESC,e.ReviewEventId DESC) AS LastRating
   FROM learning.WordProgress p
   WHERE p.UserId=@user AND p.WordId IN (SELECT TRY_CONVERT(bigint,value) FROM STRING_SPLIT(@ids,','))
   """,("user",actor.UserId),("ids",ids))).ToDictionary(r=>Convert.ToInt64(r["wordId"]));
  // Nạp các từ cùng cấp một lần vào bảng tạm có khóa (LevelId,WordId), rồi mỗi đáp án chỉ quét cấp của nó.
  // Viết thẳng CROSS APPLY trên view sẽ quét toàn bộ từ cho từng đáp án: ~1 s cho 20 từ, cách này ~0,1 s.
  var candidates=await Database.Query(c,"""
   DECLARE @t TABLE(WordId bigint PRIMARY KEY,Simplified nvarchar(100) NOT NULL,Pinyin nvarchar(200) NOT NULL,HanViet nvarchar(200) NULL,MeaningVi nvarchar(2000) NULL,MeaningEn nvarchar(2000) NULL,LevelId int NULL);
   INSERT @t SELECT w.WordId,w.Simplified,w.Pinyin,w.HanViet,w.MeaningVi,w.MeaningEn,(SELECT MIN(l.LevelId) FROM catalog.PublishedWordLevels l WHERE l.WordId=w.WordId)
    FROM catalog.PublishedWords w WHERE w.WordId IN (SELECT TRY_CONVERT(bigint,value) FROM STRING_SPLIT(@ids,','));
   DECLARE @pool TABLE(LevelId int NOT NULL,WordId bigint NOT NULL,Simplified nvarchar(100) NOT NULL,Pinyin nvarchar(200) NOT NULL,HanViet nvarchar(200) NULL,MeaningVi nvarchar(2000) NULL,MeaningEn nvarchar(2000) NULL,Meaning nvarchar(2000) NOT NULL,PRIMARY KEY(LevelId,WordId));
   INSERT @pool SELECT l.LevelId,w.WordId,w.Simplified,w.Pinyin,w.HanViet,w.MeaningVi,w.MeaningEn,COALESCE(w.MeaningVi,w.MeaningEn)
    FROM catalog.PublishedWordLevels l JOIN catalog.PublishedWords w ON w.WordId=l.WordId
    WHERE l.LevelId IN (SELECT LevelId FROM @t) AND COALESCE(w.MeaningVi,w.MeaningEn) IS NOT NULL;
   SELECT t.WordId AS TargetId,1 AS IsTarget,t.WordId AS Id,t.Simplified,t.Pinyin,t.HanViet,t.MeaningVi,t.MeaningEn FROM @t t
   UNION ALL
   SELECT t.WordId,0,d.WordId,d.Simplified,d.Pinyin,d.HanViet,d.MeaningVi,d.MeaningEn
   FROM @t t CROSS APPLY (
    SELECT TOP(16) p.WordId,p.Simplified,p.Pinyin,p.HanViet,p.MeaningVi,p.MeaningEn
    FROM @pool p
    WHERE p.LevelId=t.LevelId AND p.WordId<>t.WordId AND p.Simplified<>t.Simplified AND p.Meaning<>COALESCE(t.MeaningVi,t.MeaningEn,N'')
    ORDER BY CASE WHEN CHARINDEX(LEFT(t.Simplified,1),p.Simplified)>0 OR CHARINDEX(RIGHT(t.Simplified,1),p.Simplified)>0 THEN 0 ELSE 1 END,
     ABS(LEN(p.Simplified)-LEN(t.Simplified)),NEWID()
   ) d
   OPTION (RECOMPILE);
   """,("ids",ids));
  var byTarget=candidates.GroupBy(r=>Convert.ToInt64(r["targetId"])).ToDictionary(g=>g.Key,g=>g.ToList());
  if(byTarget.Count!=values.Length)throw new ApiError(409,"Có từ không còn khả dụng. Hãy bắt đầu phiên mới.");
  static object Option(Dictionary<string,object?> r)=>new{id=Convert.ToInt64(r["id"]),simplified=r["simplified"],pinyin=r["pinyin"],hanViet=r["hanViet"],meaningVi=r["meaningVi"],meaningEn=r["meaningEn"]};
  static string Meaning(Dictionary<string,object?> r)=>(r["meaningVi"]??r["meaningEn"]) as string??"";
  return values.Select(long.Parse).Select(wordId=>{
   var rows=byTarget[wordId];var target=rows.Single(r=>Convert.ToInt32(r["isTarget"])==1);
   progress.TryGetValue(wordId,out var p);
   var repetitions=p is null?0:Convert.ToInt32(p["repetitions"]);
   int? lastRating=p?["lastRating"] is {} rating?Convert.ToInt32(rating):null;
   var type=ExercisePlanner.Pick(repetitions,lastRating,wordId);
   // Phương án nhiễu không được chung nét nghĩa nào với đáp án hay với nhau (爱 “love, like…” và 爱好 “love, like…”
   // đều đúng), nếu không người học bị chấm sai oan.
   var seenHan=new HashSet<string>{(string)target["simplified"]!};var seenGloss=ExercisePlanner.Glosses(Meaning(target));
   var distractors=new List<Dictionary<string,object?>>();
   foreach(var r in rows.Where(r=>Convert.ToInt32(r["isTarget"])==0)){
    var glosses=ExercisePlanner.Glosses(Meaning(r));
    if(distractors.Count==3||glosses.Count==0||glosses.Overlaps(seenGloss)||!seenHan.Add((string)r["simplified"]!))continue;
    seenGloss.UnionWith(glosses);distractors.Add(r);
   }
   // Cấp có quá ít từ thì bài chọn không đủ 4 phương án: chuyển sang bài gõ pinyin, không cần phương án.
   if(ExercisePlanner.NeedsOptions(type)&&distractors.Count<3)type=ExercisePlanner.PinyinInput;
   var options=ExercisePlanner.NeedsOptions(type)?distractors.Append(target).OrderBy(_=>Random.Shared.Next()).Select(Option).ToArray():[];
   return (object)new{wordId,type,isNew=repetitions==0,options};
  }).ToArray();
 }
}

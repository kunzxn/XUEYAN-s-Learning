// Chọn dạng bài cho một lượt học theo mức thành thạo của từ: từ mới làm bài dễ (nhận diện nghĩa),
// càng ôn nhiều lần thì càng chuyển sang dạng khó hơn (nghe, nhớ lại chữ, gõ pinyin, thanh điệu).
// Thuần logic, O(1): không đọc DB, không ngẫu nhiên — cùng đầu vào luôn ra cùng dạng bài để dễ kiểm thử.
public static class ExercisePlanner
{
    public const string Flashcard="flashcard",MeaningChoice="meaning-choice",HanziChoice="hanzi-choice",ListenChoice="listen-choice",PinyinInput="pinyin-input",ToneChoice="tone-choice";
    public static readonly IReadOnlySet<string> Types=new HashSet<string>{Flashcard,MeaningChoice,HanziChoice,ListenChoice,PinyinInput,ToneChoice};
    /// <summary>Dạng bài có đáp án tự chấm (khác thẻ lật tự đánh giá).</summary>
    public static bool IsGraded(string type)=>type!=Flashcard&&Types.Contains(type);
    /// <summary>Dạng bài cần 3 phương án nhiễu từ server.</summary>
    public static bool NeedsOptions(string type)=>type is MeaningChoice or HanziChoice or ListenChoice;
    /// <summary>Các nét nghĩa của một định nghĩa (“sắp xếp, thu xếp” → {sắp xếp, thu xếp}), chuẩn hóa để so trùng.</summary>
    public static HashSet<string> Glosses(string meaning)=>meaning.Split([',',';','/','，','；'],StringSplitOptions.RemoveEmptyEntries|StringSplitOptions.TrimEntries)
        .Select(g=>g.Trim('(',')',' ','.').ToLowerInvariant()).Where(g=>g.Length>0).ToHashSet();
    private static readonly string[] Advanced=[PinyinInput,HanziChoice,ToneChoice,ListenChoice];

    public static string Pick(int repetitions,int? lastRating,long wordId)
    {
        if(repetitions<=0)return MeaningChoice;          // từ mới: nhận diện nghĩa sau thẻ giới thiệu
        if(lastRating==1)return MeaningChoice;           // vừa quên: lùi về dạng dễ để lấy lại
        if(repetitions==1)return ListenChoice;           // nghe âm → chọn chữ
        if(repetitions==2)return HanziChoice;            // nghĩa → chọn chữ
        // Từ đã quen: xoay vòng các dạng khó, lệch theo wordId để một phiên không toàn một dạng.
        var index=(int)((repetitions-3+(wordId%Advanced.Length))%Advanced.Length);
        return Advanced[index];
    }
}

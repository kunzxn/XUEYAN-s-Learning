-- Ghi lại dạng bài của mỗi lượt học. IsCorrect đã có từ 01-schema; cột mới cho phép NULL nên lịch sử cũ giữ nguyên.
SET XACT_ABORT ON;
BEGIN TRANSACTION;
IF COL_LENGTH(N'learning.ReviewEvents',N'ExerciseType') IS NULL
 ALTER TABLE learning.ReviewEvents ADD ExerciseType varchar(20) NULL
  CONSTRAINT CK_ReviewEventsExerciseType CHECK (ExerciseType IN ('flashcard','meaning-choice','hanzi-choice','listen-choice','pinyin-input','tone-choice'));
IF NOT EXISTS(SELECT 1 FROM dbo.SchemaMigrations WHERE Version='012-exercise-types')
INSERT dbo.SchemaMigrations(Version) VALUES('012-exercise-types');
COMMIT;

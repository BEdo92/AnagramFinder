using Anagramma.Interfaces;

namespace Anagramma.Helpers;

public class WordListHelper : IWordListHelper
{
    private readonly string _filePath;
    private readonly Lazy<List<string>> _words;

    public WordListHelper(string filePath)
    {
        ArgumentNullException.ThrowIfNull(filePath);

        _filePath = filePath;
        _words = new Lazy<List<string>>(LoadWords);
    }

    private List<string> LoadWords()
    {
        if (!File.Exists(_filePath))
            return [];
        return [.. File.ReadAllLines(_filePath)
                      .Where(line => !string.IsNullOrWhiteSpace(line))
                      .Select(line => line.Trim())];
    }

    public List<string> GetWords() => _words.Value;
}

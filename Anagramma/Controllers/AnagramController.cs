using Anagramma.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Anagramma.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnagramController(IWordListHelper wordListHelper) : ControllerBase
{
    [HttpPost]
    public IActionResult GetAnagramsOfWord(WordRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Word))
        {
            return Ok(new List<string>());
        }

        var targetDict = BuildCharCount(request.Word);

        var anagrams = wordListHelper.GetWords()
            .Where(w => !string.Equals(w, request.Word, StringComparison.OrdinalIgnoreCase))
            .Where(w => BuildCharCount(w).Count == targetDict.Count &&
                        BuildCharCount(w).All(kv => targetDict.TryGetValue(kv.Key, out var count) && count == kv.Value))
            .ToList();

        return Ok(anagrams);
    }

    private static Dictionary<char, int> BuildCharCount(string s)
    {
        var dict = new Dictionary<char, int>();
        foreach (var c in s.ToLowerInvariant())
        {
            if (!char.IsLetter(c))
            {
                continue; // Optional: skip non-letters
            }

            dict[c] = dict.TryGetValue(c, out var count) ? count + 1 : 1;
        }
        return dict;
    }
}

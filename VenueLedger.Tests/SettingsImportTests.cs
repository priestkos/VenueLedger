using System;
using System.IO;
using System.Linq;
using Newtonsoft.Json;
using VenueLedger;

namespace VenueLedger.LogicTests;

/// <summary>
/// VenueLedger leaving KosHome: the settings KosHome's VenueLedger app saved and the first standalone VenueLedger's both
/// load into this plugin's types, anything else in a "$type" is refused, and the IPC names are VenueLedger's own.
/// Synthetic values with the real "$type" layout of each file.
/// </summary>
internal static partial class Program
{
    private const string KosHomeLedgerFile = """
        {
          "$type": "KosHome.Apps.VenueLedger.Configuration, KosHome",
          "Version": 1,
          "Venues": [ { "$type": "KosHome.Apps.VenueLedger.Venue, KosHome", "Id": "v1", "Name": "Moonlit Lounge", "World": "Ultros", "District": "The Goblet", "Ward": 12, "Plot": 8, "Favourite": true, "Kind": 0 } ],
          "BoardZone": "Europe/London",
          "Use24Hour": false,
          "AlertsEnabled": true,
          "AlertMinutes": 30,
          "AlertedSessions": { "$type": "System.Collections.Generic.Dictionary`2[[System.String, System.Private.CoreLib],[System.Int64, System.Private.CoreLib]], System.Private.CoreLib", "v1|638000000000000000": 638000000000000000 }
        }
        """;

    private static void SettingsImport()
    {
        Section("Settings import from KosHome and the first standalone");

        var c = SettingsJson.Deserialize<Configuration>(KosHomeLedgerFile)!;
        Eq(c.Venues.Count, 1, "KosHome file: one venue");
        Eq(c.Venues[0].Name, "Moonlit Lounge", "KosHome file: the venue's name");
        Ok(c.Venues[0].Favourite && c.Venues[0].Ward == 12 && c.Venues[0].Plot == 8, "KosHome file: favourite, ward and plot");
        Eq(c.BoardZone, "Europe/London", "KosHome file: board zone");
        Ok(!c.Use24Hour && c.AlertsEnabled && c.AlertMinutes == 30, "KosHome file: clock and alert settings");
        Eq(c.AlertedSessions.Count, 1, "KosHome file: alerted sessions (a CoreLib generic) load");

        var old = KosHomeLedgerFile.Replace("KosHome.Apps.VenueLedger.", "VenueLedger.").Replace(", KosHome\"", ", VenueLedger\"");
        Ok(old.Contains("\"VenueLedger.Venue, VenueLedger\""), "control: the first standalone's names are in the text");
        Eq(SettingsJson.Deserialize<Configuration>(old)!.Venues[0].Name, "Moonlit Lounge", "first standalone file loads");

        var saved = SettingsJson.Serialize(c);
        Ok(!saved.Contains("KosHome"), "saved settings carry no KosHome type name");
        Eq(SettingsJson.Deserialize<Configuration>(saved)!.Venues[0].Name, "Moonlit Lounge", "saved settings read back");

        Ok(KosHomeLedgerFile.Contains("\"KosHome.Apps.VenueLedger.Venue, KosHome\""), "control: the name being swapped is there");
        foreach (var type in new[]
                 {
                     "KosHome.KosHomePlugin, KosHome",                 // KosHome's own types are not settings of ours
                     "KosHome.Apps.Quill14.Configuration, KosHome",    // another app's
                     "VenueLedger.Venue, SomethingElse",               // our name, foreign assembly
                     "System.IO.FileInfo, System.Private.CoreLib",     // CoreLib outside the allowed namespaces
                 })
        {
            var json = KosHomeLedgerFile.Replace("\"KosHome.Apps.VenueLedger.Venue, KosHome\"", JsonConvert.ToString(type));
            var refused = false;
            try { SettingsJson.Deserialize<Configuration>(json); }
            catch (JsonSerializationException) { refused = true; }
            Ok(refused, "refused: " + type);
        }

        var root = Path.Combine("C:", "cfg");
        var own = Path.Combine(root, "VenueLedger", "VenueLedger.json");
        Ok(SettingsJson.Candidates(own, root).SequenceEqual([own, Path.Combine(root, "KosHome", "VenueLedger.json"), Path.Combine(root, "VenueLedger.json")]),
           "looked for in order: own file, KosHome's, the first standalone's");

        Section("IPC names");
        Eq(LedgerLink.ApiVersion, "VenueLedger.ApiVersion", "version gate");
        Eq(LedgerLink.FindByAddress, "VenueLedger.FindByAddress", "find gate");
        Eq(LedgerLink.AddVenue, "VenueLedger.AddVenue", "add gate");
        Ok(new[] { LedgerLink.ApiVersion, LedgerLink.FindByAddress, LedgerLink.AddVenue }.All(n => !n.Contains("KosHome")),
           "no gate is named after KosHome");
    }
}

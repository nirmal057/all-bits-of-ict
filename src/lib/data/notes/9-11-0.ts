
import type { Note } from "../../types";

export const note_9_11_0: Note = {
    id: "note-9-11-0",
    title: "9.11 ගොනු සහ දත්ත සමුදාය හැසිරවීම",
    type: "html",
    content: `
      <h2>9.11 ගොනු සහ දත්ත සමුදාය හැසිරවීම (File and Database Handling)</h2>
      
      <h3>ගොනු හැසිරවීම (File Handling)</h3>
      <p>Python වැනි ක්‍රමලේඛන භාෂා, පරිගණකයේ ගොනු පද්ධතියේ ඇති ගොනු (files) සමඟ වැඩ කිරීමට පහසුකම් සපයයි. දත්ත ස්ථිරව ගබඩා කිරීමට මෙය එක් ක්‍රමයකි. ගොනු හැසිරවීමේ මූලික මෙහෙයුම් නම්:</p>
      <ul>
        <li><b>විවෘත කිරීම (Opening):</b> ගොනුවක් සමඟ වැඩ කිරීමට පෙර එය <code>open()</code> ශ්‍රිතය භාවිතයෙන් විවෘත කළ යුතුය. මෙහිදී ගොනුව කියවීමට (read - 'r'), ලිවීමට (write - 'w'), හෝ එකතු කිරීමට (append - 'a') ද යන්න සඳහන් කරයි.</li>
        <li><b>කියවීම (Reading):</b> විවෘත කළ ගොනුවකින් දත්ත කියවා වැඩසටහන තුළට ලබා ගැනීම.</li>
        <li><b>ලිවීම (Writing):</b> වැඩසටහනේ ඇති දත්ත ගොනුවක් තුළට ලිවීම. ලිවීමේදී පවතින දත්ත මකා අලුත් දත්ත ලියැවේ.</li>
        <li><b>එකතු කිරීම (Appending):</b> පවතින ගොනුවක අවසානයට නව දත්ත එකතු කිරීම.</li>
        <li><b>වසා දැමීම (Closing):</b> ගොනුව සමඟ වැඩ කිරීම අවසන් වූ පසු, එය <code>close()</code> ශ්‍රිතයෙන් වසා දැමීම හොඳ පුරුද්දකි. මෙය සම්පත් නිදහස් කිරීමට සහ දත්ත සුරක්ෂිතව ගබඩා වීම සහතික කිරීමට උපකාරී වේ. <code>with</code> ප්‍රකාශය භාවිතා කිරීමෙන් ගොනුව ස්වයංක්‍රීයව වැසී යයි.</li>
      </ul>
      <Activity id="python-sandbox" code={\`# Writing to a file using 'with' statement (recommended)
# 'w' mode creates the file if it does not exist, and overwrites it if it does.
with open("myfile.txt", "w") as f:
    f.write("Hello, World!\\n")
    f.write("This is a new line.\\n")

# Appending to the same file
# 'a' mode adds content to the end of the file.
with open("myfile.txt", "a") as f:
    f.write("This line is appended.\\n")

# Reading from a file
print("Reading the content of myfile.txt:")
with open("myfile.txt", "r") as f:
    content = f.read()
    print(content)
\`}/>

      <h3 class="mt-6">දත්ත සමුදාය හැසිරවීම (Database Handling)</h3>
      <p>විශාල සහ ව්‍යුහගත දත්ත ප්‍රමාණයක් කළමනාකරණය සඳහා දත්ත සමුදායන් (Databases) භාවිතා වේ. Python, MySQL, SQLite, PostgreSQL වැනි විවිධ දත්ත සමුදායන් සමඟ සම්බන්ධ වීමට සහ දත්ත හැසිරවීමට පුස්තකාල (libraries) සපයයි.</p>
      <p>මූලික මෙහෙයුම්:</p>
      <ul>
        <li><b>සම්බන්ධ වීම (Connecting):</b> දත්ත සමුදායට සම්බන්ධතාවයක් (connection) ඇති කර ගැනීම.</li>
        <li><b>විමසුම් ක්‍රියාත්මක කිරීම (Executing Queries):</b> SQL (Structured Query Language) වැනි භාෂා භාවිතයෙන් දත්ත ලබා ගැනීමට (SELECT), එකතු කිරීමට (INSERT), යාවත්කාලීන කිරීමට (UPDATE), හෝ මැකීමට (DELETE) විමසුම් ක්‍රියාත්මක කිරීම.</li>
        <li><b>ප්‍රතිඵල ලබා ගැනීම (Fetching Results):</b> ක්‍රියාත්මක කළ SELECT විමසුමකින් ලැබුණු දත්ත වැඩසටහන තුළට ලබා ගැනීම.</li>
        <li><b>සම්බන්ධතාවය වසා දැමීම (Closing Connection):</b> දත්ත සමුදාය සමඟ වැඩ කිරීම අවසන් වූ පසු සම්බන්ධතාවය විසන්ධි කිරීම.</li>
      </ul>
       <p>ඊළඟ සටහනෙන් අපි මෙම දත්ත සමුදා මෙහෙයුම් Python සමඟ ප්‍රායෝගිකව භාවිතා කරන ආකාරය බලමු.</p>
    `,
    tags: ["file handling", "database", "python", "io"],
};

  

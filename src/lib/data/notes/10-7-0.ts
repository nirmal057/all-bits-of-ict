
import type { Note } from "../../types";

export const note_10_7_0: Note = {
    id: "note-10-7-0",
    title: "ගතික වෙබ් පිටු (PHP & MySQL)",
    type: "html",
    content: `
      <h2>ගතික වෙබ් පිටු (Dynamic Web Pages)</h2>
      <p>ස්ථිතික (static) වෙබ් පිටුවක් සෑම විටම එකම අන්තර්ගතය පෙන්වන අතර, ගතික (dynamic) වෙබ් පිටුවක අන්තර්ගතය, පරිශීලකයා, වේලාව, හෝ වෙනත් සාධක මත වෙනස් විය හැක. PHP වැනි සේවාදායක-පාර්ශ්ව (server-side) භාෂා සහ MySQL වැනි දත්ත සමුදායන් (databases) භාවිතයෙන් ගතික වෙබ් පිටු නිර්මාණය කරයි.</p>

      <h3>PHP යනු කුමක්ද?</h3>
      <p>PHP (Hypertext Preprocessor) යනු වෙබ් සංවර්ධනය සඳහා විශේෂයෙන් නිර්මාණය කරන ලද ජනප්‍රිය සේවාදායක-පාර්ශ්ව ස්ක්‍රිප්ටින් භාෂාවකි. PHP කේතය වෙබ් සේවාදායකයේ (web server) ක්‍රියාත්මක වී, ප්‍රතිඵලය ලෙස සාමාන්‍ය HTML කේතයක් ජනනය කර, එය පරිශීලකයාගේ බ්‍රව්සරයට යවයි.</p>

      <h3>PHP සහ HTML එකට භාවිතය</h3>
      <p>PHP කේත, <code>&lt;?php ... ?&gt;</code> ටැග් තුළ HTML කේතය සමඟ මිශ්‍ර කර ලිවිය හැක.</p>

      <h3>දත්ත සමුදා සම්බන්ධතාවය (MySQL)</h3>
      <p>PHP, MySQL වැනි දත්ත සමුදායන් සමඟ පහසුවෙන් සම්බන්ධ විය හැක. මෙමගින් පරිශීලක තොරතුරු ගබඩා කිරීම, නිෂ්පාදන ලැයිස්තු පෙන්වීම, සහ සෙවුම් ප්‍රතිඵල ජනනය කිරීම වැනි සංකීර්ණ කාර්යයන් කළ හැක.</p>
      
      <Activity id="python-sandbox" code={\`<?php
// This is a PHP code block. It will not be visible in the user's browser.
// The server will execute it and send the result as HTML.

$servername = "localhost";
$username = "username";
$password = "password";
$dbname = "myDB";

// Create connection (This is a conceptual example)
// $conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
// if ($conn->connect_error) {
//   die("Connection failed: " . $conn->connect_error);
// }

$user_name = "Nimal";
$current_time = date("h:i:sa");

?>

<!DOCTYPE html>
<html>
<head>
<title>Dynamic Page</title>
</head>
<body>

<h1>Welcome, <?php echo $user_name; ?>!</h1>
<p>The current time on the server is <?php echo $current_time; ?>.</p>

</body>
</html>
\`}/>
    `,
    tags: ["php", "mysql", "dynamic web", "server-side"],
    relatedQuestions: [{ id: "pq-2022-p1-47", content: "", questionNumber: 0, correctAnswer: 0, options: []}, { id: "pq-2022-p1-48", content: "", questionNumber: 0, correctAnswer: 0, options: []}, { id: "pq-2022-p2-1c", content: "", questionNumber: "", totalMarks: 0}, { id: "pq-2022-p2-1d", content: "", questionNumber: "", totalMarks: 0}],
};
    
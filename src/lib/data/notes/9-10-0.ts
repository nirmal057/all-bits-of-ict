
import type { Note } from "../../types";

export const note_9_10_0: Note = {
    id: "note-9-10-0",
    title: "දත්ත ව්‍යුහ",
    type: "html",
    content: `
      <h2>දත්ත ව්‍යුහ (Data Structures)</h2>
      <p>දත්ත ව්‍යුහයක් යනු දත්ත කාර්යක්ෂමව ගබඩා කිරීමට, සංවිධානය කිරීමට සහ කළමනාකරණය කිරීමට භාවිතා කරන ක්‍රමයකි. Python වල බහුලව භාවිතා වන මූලික දත්ත ව්‍යුහ කිහිපයක් ඇත.</p>

      <h3>Strings (තන්තු)</h3>
      <p>අක්ෂර අනුක්‍රමයකි. Python වල තනි උද්ධෘත (' ') හෝ ද්විත්ව උද්ධෘත (" ") භාවිතයෙන් තන්තු නිර්මාණය කරයි. මේවා වෙනස් කළ නොහැකි (immutable) දත්ත වර්ගයකි.</p>
      <pre><code class="language-python">my_string = "Hello, ICT!"</code></pre>

      <h3>Lists (ලැයිස්තු)</h3>
      <p>වෙනස් කළ හැකි (mutable), ඇණවුම් කළ (ordered) අයිතම එකතුවකි. හතරැස් වරහන් ([ ]) භාවිතයෙන් ලැයිස්තු නිර්මාණය කෙරේ. විවිධ දත්ත වර්ගවල අයිතම අඩංගු විය හැක.</p>
      <pre><code class="language-python">my_list = [10, "Python", 3.14, True]</code></pre>

      <h3>Tuples (ටියුපල්)</h3>
      <p>වෙනස් කළ නොහැකි (immutable), ඇණවුම් කළ (ordered) අයිතම එකතුවකි. සාමාන්‍ය වරහන් (( )) භාවිතයෙන් නිර්මාණය කෙරේ. ලැයිස්තුවක් මෙන් වුවද, නිර්මාණය කළ පසු එහි අංග වෙනස් කළ නොහැක.</p>
      <pre><code class="language-python">my_tuple = (10, "Python", 3.14, True)</code></pre>

      <h3>Dictionaries (ශබ්දකෝෂ)</h3>
      <p>යතුරු-අගය (key-value) යුගල වලින් සමන්විත, වෙනස් කළ හැකි (mutable), ඇණවුම් නොකළ (unordered - Python 3.7+ වල ඇණවුම් කර ඇත) එකතුවකි. සෑම යතුරක්ම අනන්‍ය විය යුතුය. වක් වරහන් ({ }) භාවිතයෙන් නිර්මාණය කෙරේ.</p>
      <pre><code class="language-python">my_dict = {"name": "Nimal", "age": 25, "city": "Kandy"}</code></pre>
    `,
    tags: ["data structures", "python", "lists", "tuples", "dictionaries"],
    relatedQuestions: ["pq-2022-p1-40"],
};


import type { Note } from "../../types";

export const note_9_8_5: Note = {
    id: "note-9-8-5",
    title: "while ලූපය",
    type: "html",
    content: `
      <h2><code>while</code> ලූපය (Condition-controlled Loop)</h2>
      <p><code>while</code> ලූපය, ලබා දී ඇති කොන්දේසියක් සත්‍ය (True) ව පවතින තාක් කල්, ඊට අදාළ කේත කුට්ටිය නැවත නැවත ක්‍රියාත්මක කරයි. කොන්දේසිය ආරම්භයේදීම අසත්‍ය නම්, ලූපය කිසිසේත්ම ක්‍රියාත්මක නොවේ. ලූපය අනන්ත වාරයක් ක්‍රියාත්මක වීම වැළැක්වීමට (infinite loop), ලූපය තුළ කොන්දේසියට බලපාන විචල්‍යය යාවත්කාලීන කිරීම අත්‍යවශ්‍ය වේ.</p>
      
      <h4 class="mt-4">Syntax</h4>
      <pre class="bg-gray-100 dark:bg-gray-800 p-3 rounded-md mt-2"><code>while condition:
    # block of code to be executed
    # ...
    # update the variable in the condition
</code></pre>

      <h4 class="mt-4">උදාහරණය: 1 සිට 5 දක්වා සංඛ්‍යා මුද්‍රණය කිරීම</h4>
      <Activity id="python-sandbox" code={\`# Initialize a counter variable
count = 1

# The loop will continue as long as 'count' is less than or equal to 5
while count <= 5:
    print(count)
    # IMPORTANT: Update the counter to avoid an infinite loop
    count = count + 1 # or count += 1

print("Loop finished!")\`} />

      <h4 class="mt-4">උදාහරණය: පරිශීලකයා 'quit' යතුරු කරන තෙක් ආදාන ලබා ගැනීම</h4>
       <Activity id="python-sandbox" code={\`# This example won't work perfectly in this simple sandbox 
# because input() is tricky, but it shows the logic.
# In a real Python environment, this would run until you type 'quit'.

# prompt = "Enter a word (type 'quit' to exit): "
# user_input = "" # Initialize the variable

# while user_input.lower() != "quit":
#     user_input = input(prompt)
#     if user_input.lower() != "quit":
#         print(f"You entered: {user_input}")

# print("Goodbye!")

# SIMULATED VERSION FOR THE SANDBOX:
print("Simulating a user typing 'Hello', 'World', then 'quit'")
simulated_inputs = ["Hello", "World", "quit"]
i = 0
user_input = ""

while user_input.lower() != "quit":
    user_input = simulated_inputs[i]
    print(f"> User entered: {user_input}")
    if user_input.lower() != "quit":
        print(f"You entered: {user_input}")
    i += 1

print("Goodbye!")

\`} />
    `,
    tags: ["control structures", "repetition", "looping", "while", "python"],
};

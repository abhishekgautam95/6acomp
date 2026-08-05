export interface Question {
  id: number;
  text: string;
  options: string[];
  correctOptionIndex: number;
  difficulty: string;
  explanation: string;
}

const questionsText = `Q1. Which category of animation determines how an object appears on a slide during a presentation? (Easy)
A. Exit
B. Entrance
C. Emphasis
D. Motion Path

Q2. What type of animation effect makes an object on a slide pulse, spin, grow, or change color without entering or leaving the slide? (Easy)
A. Entrance
B. Motion Path
C. Emphasis
D. Exit

Q3. Which animation category controls how an object disappears or leaves the slide screen? (Easy)
A. Entrance
B. Exit
C. Emphasis
D. Custom Path

Q4. Which animation feature allows an object to move along a specific line, arc, or custom route on the slide? (Easy)
A. Emphasis
B. Motion Path
C. Exit
D. Transition

Q5. Rohan wants an image to zoom into his slide as soon as he opens it. Which animation category should he choose? (Medium)
A. Exit
B. Entrance
C. Emphasis
D. Transition

Q6. Priya wants her company logo to spin continuously while she speaks about her project. Which animation effect is best suited for this? (Medium)
A. Fly Out
B. Fade Exit
C. Pulse / Spin Emphasis
D. Wipe Entrance

Q7. Which animation category would you use if you want a star shape to fly off the bottom edge of your slide at the end of a explanation? (Medium)
A. Entrance Effect
B. Exit Effect
C. Emphasis Effect
D. Motion Path Effect

Q8. How many primary categories of animation effects are available in Microsoft PowerPoint? (Easy)
A. 2
B. 3
C. 4
D. 5

Q9. Which tool in PowerPoint allows you to copy an animation effect from one shape and apply it quickly to another shape? (Easy)
A. Format Painter
B. Animation Pane
C. Animation Painter
D. Copy-Paste

Q10. To apply the same animation effect to multiple objects repeatedly using Animation Painter, you should: (Challenging)
A. Single-click the Animation Painter button
B. Double-click the Animation Painter button
C. Right-click the Animation Painter button
D. Hold the Ctrl key and click Animation Painter

Q11. What is the main purpose of the "Preview" button in the Animations tab? (Easy)
A. To start the full-screen slide show
B. To test and view animations on the current slide without launching the full slide show
C. To print the slides on paper
D. To change the font size of text

Q12. Where is the Preview button located in Microsoft PowerPoint? (Medium)
A. Under the File tab
B. At the extreme left on the Animations tab and Transitions tab
C. On the Status Bar at the bottom
D. Under the Review tab

Q13. The motion or visual effect that occurs when moving from one slide to the next slide during a presentation is called a: (Easy)
A. Cell Animation
B. Custom List
C. Slide Transition
D. Flash Fill

Q14. What is the main difference between an Animation and a Transition in PowerPoint? (Medium)
A. Animations apply to entire slides, while Transitions apply to individual objects.
B. Transitions control slide-to-slide changes, while Animations apply to individual objects on a slide.
C. Transitions can only be used in Excel, while Animations are used in PowerPoint.
D. There is no difference; both mean the exact same thing.

Q15. Which group under the Transitions tab allows you to set the duration and sound effect for a slide change? (Medium)
A. Animation Group
B. Timing Group
C. Preview Group
D. Slides Group

Q16. Which of the following is an example of an Entrance animation effect? (Medium)
A. Fly In
B. Shrink & Turn Exit
C. Teeter
D. Spin

Q17. Which of the following is an example of an Exit animation effect? (Medium)
A. Appear
B. Disappear / Fly Out
C. Grow/Shrink
D. Bounce Entrance

Q18. An object on a slide follows a curved loop path across the screen. Which animation feature creates this movement? (Challenging)
A. Entrance Effect
B. Exit Effect
C. Custom Motion Path
D. Emphasis Pulse

Q19. Which specialized tool in PowerPoint allows you to select freehand ink drawings or handwritten annotations by drawing a loop around them? (Easy)
A. Select All Tool
B. Format Painter
C. Lasso Select Tool
D. Ink Eraser

Q20. How do you select handwritten ink notes on a slide using the Lasso Select tool? (Medium)
A. By clicking on each letter individually
B. By drawing a continuous freehand boundary line around the ink objects
C. By pressing Ctrl + A on the keyboard
D. By double-clicking the mouse wheel

Q21. Which key on the keyboard is used to select contiguous (continuous/adjacent) photographs in the Photo Album dialog box? (Easy)
A. Ctrl key
B. Alt key
C. Shift key
D. Tab key

Q22. Which key should you hold down if you want to select non-contiguous (random/individual) photographs in the Photo Album window? (Medium)
A. Shift key
B. Ctrl key
C. Caps Lock key
D. Esc key

Q23. Sanya wants to select photographs from picture 1 to picture 10 in a continuous line inside the Photo Album window. Which key combination should she use? (Medium)
A. Click picture 1, press Ctrl, and click picture 10
B. Click picture 1, hold Shift, and click picture 10
C. Double-click picture 1 and press Spacebar
D. Hold Alt and press Arrow keys

Q24. Which PowerPoint feature allows users to quickly insert a collection of digital photographs into a stylized presentation format with customized picture layouts? (Easy)
A. SmartArt
B. Photo Album
C. ClipArt
D. Custom List

Q25. What option in the Photo Album feature allows you to change the picture arrangement (e.g., 2 pictures per slide with titles)? (Medium)
A. Frame Shape
B. Picture Layout
C. Theme Selection
D. Transition Effect

Q26. If you need to share your PowerPoint presentation with audience members in physical paper form, what option should you use? (Easy)
A. Save As PDF
B. Print Presentation / Handouts
C. Export as Video
D. Send via Flash Fill

Q27. Which tab in PowerPoint contains the options to print your slides or print audience Handouts? (Easy)
A. Home Tab
B. Insert Tab
C. File Tab (Backstage View)
D. View Tab

Q28. What are printed paper copies of presentation slides given to audience members for reference called? (Medium)
A. Worksheets
B. Handouts
C. Custom Lists
D. Ink Annotations

Q29. Which print setting allows you to save paper by printing multiple slides (such as 3, 4, or 6 slides) on a single sheet of paper? (Medium)
A. Full Page Slides
B. Handouts Layout
C. Notes Pages
D. Outline View

Q30. Which feature under the Draw tab converts hand-drawn mathematical formulas or ink shapes into clean, formatted digital shapes? (Challenging)
A. Animation Painter
B. Ink to Shape / Ink to Math
C. Lasso Select
D. AutoFit

Q31. Which Excel feature automatically detects a pattern in your data entry and completes the remaining rows automatically? (Easy)
A. AutoFit
B. Flash Fill
C. Custom List
D. Merge & Center

Q32. Rahul types "Amit" in cell A1 and "Sharma" in cell B1. In cell C1, he types "Amit Sharma". When he starts typing in cell C2, Excel automatically suggests full names for all remaining rows. Which feature is at work? (Medium)
A. Merge Cells
B. Custom List
C. AutoCorrect
D. Flash Fill

Q33. Which tab on the Excel Ribbon contains the "Flash Fill" command button in the Data Tools group? (Easy)
A. Insert Tab
B. Data Tab
C. Page Layout Tab
D. View Tab

Q34. Besides the Data tab, under which other tab and group can you find the Flash Fill option in Excel? (Medium)
A. Home Tab -> Editing Group (under Fill menu)
B. Formulas Tab -> Function Library
C. Insert Tab -> Tables Group
D. View Tab -> Zoom Group

Q35. What is the keyboard shortcut key to run Flash Fill in Microsoft Excel? (Challenging)
A. Ctrl + C
B. Ctrl + E
C. Ctrl + F
D. Ctrl + Z

Q36. Which feature in MS Excel allows users to create their own personalized list/series of data (such as employee names or department names) for quick auto-filling? (Easy)
A. Flash Fill
B. Custom List
C. AutoFit
D. Merge Across

Q37. Excel automatically fills days of the week (Monday, Tuesday...) or months (January, February...) when you drag the fill handle. What built-in feature makes this possible? (Medium)
A. Default Custom Lists
B. Animation Painter
C. Undo Feature
D. Flash Fill

Q38. Where can a user go in Excel to create a new Custom List? (Challenging)
A. File -> Options -> Advanced -> Edit Custom Lists
B. Insert Tab -> Illustrations -> Custom List
C. View Tab -> Sheet Options -> Custom List
D. Home Tab -> Styles -> Custom List

Q39. What happens when you type the first item of a saved Custom List into a cell and drag the AutoFill handle down? (Medium)
A. It copies the exact same word into all cells.
B. It displays an error message.
C. It populates the cells with the remaining items from your custom list in order.
D. It deletes the worksheet permanently.

Q40. Which statement correctly distinguishes between Flash Fill and Custom List? (Challenging)
A. Flash Fill combines or extracts data based on examples you type; Custom Lists generate a pre-defined sequence of text items.
B. Flash Fill is used to format font sizes; Custom List is used to print worksheets.
C. Custom List works automatically based on patterns; Flash Fill requires manually typing every single cell.
D. There is no difference between them.

Q41. If you type "Jan" in cell A1 and drag the fill handle down to cell A12, Excel automatically fills "Feb", "Mar", "Apr"... This is an example of a: (Medium)
A. Lasso Selection
B. Built-in Custom List / AutoFill
C. Slide Transition
D. Cell Merge

Q42. Flash Fill is used primarily for which type of tasks? (Medium)
A. Calculating mathematical formulas automatically
B. Combining first and last names, extracting initials, or formatting phone numbers based on pattern examples
C. Adding animations to Excel cells
D. Changing worksheet background colors

Q43. What is the default font size in Microsoft Excel when you open a new blank workbook? (Easy)
A. 10 pt
B. 11 pt
C. 12 pt
D. 14 pt

Q44. What is the default font style name in Microsoft Excel? (Medium)
A. Times New Roman
B. Arial
C. Calibri
D. Courier New

Q45. When text entered in an Excel cell is wider than the column width, some text gets hidden. Which feature automatically adjusts the column width to fit the longest text? (Easy)
A. Merge Cells
B. AutoFit Column Width
C. Custom List
D. Flash Fill

Q46. What is the fastest mouse action to automatically fit a column width to its content? (Medium)
A. Single-click on the row number
B. Double-click the boundary/line between two column letter headings
C. Right-click on the status bar
D. Drag the cell to the right

Q47. Which path on the Excel Ribbon is used to apply AutoFit Column Width from the menu bar? (Challenging)
A. Home Tab -> Cells Group -> Format -> AutoFit Column Width
B. Data Tab -> Data Tools -> AutoFit
C. View Tab -> Window -> AutoFit
D. Insert Tab -> Tables -> AutoFit

Q48. Which Excel merge option joins selected cells into one large cell and centers the text content inside it? (Easy)
A. Merge Across
B. Merge & Center
C. Merge Cells
D. Unmerge Cells

Q49. What does the "Merge Across" option do in Excel when you select multiple rows and columns? (Challenging)
A. It merges all selected cells into a single massive cell.
B. It merges cells horizontally across each row individually, keeping the rows separate.
C. It centers all text vertically.
D. It deletes all data in the selected cells.

Q50. Which merge option combines selected cells into a single cell without centering the text inside? (Medium)
A. Merge & Center
B. Merge Across
C. Merge Cells
D. Unmerge Cells

Q51. What happens if you select multiple cells containing different data values and apply "Merge & Center"? (Challenging)
A. All data values are combined with commas.
B. Excel keeps only the upper-left cell value and discards all other data values.
C. An error occurs and Excel closes.
D. Excel moves the extra data to a new worksheet automatically.

Q52. To split a previously merged cell back into its individual separate cells, which option should you choose? (Easy)
A. Merge Across
B. Unmerge Cells
C. AutoFit Cells
D. Delete Cells

Q53. What is the simplest method to add a new worksheet to your Excel workbook? (Easy)
A. Press Ctrl + P
B. Click the New Sheet (+) plus button next to the sheet tabs at the bottom
C. Double-click the cell A1
D. Click the Flash Fill button

Q54. Which of the following is a correct alternative method to insert a new worksheet in Excel? (Medium)
A. Right-click an existing Sheet tab and select 'Insert' -> 'Worksheet'
B. Click File -> Print
C. Double-click the Status Bar
D. Click Animations -> Add Animation

Q55. What is the keyboard shortcut to insert a new worksheet into an active Excel workbook? (Challenging)
A. Shift + F11
B. Ctrl + N
C. Alt + F4
D. Ctrl + Shift + C

Q56. Which right-click context menu option removes a worksheet permanently from an Excel workbook? (Easy)
A. Hide
B. Rename
C. Delete
D. Move or Copy

Q57. Can a deleted worksheet be restored back using the "Undo" button in Excel? (Challenging)
A. Yes, always.
B. No, deleting a worksheet is permanent and cannot be undone.
C. Yes, but only within 5 seconds.
D. Yes, if you press Ctrl + S.

Q58. Which button on the Quick Access Toolbar re-applies the last action that was undone? (Easy)
A. Undo
B. Redo
C. Save
D. Preview

Q59. What is the keyboard shortcut for the "Redo" action? (Easy)
A. Ctrl + Z
B. Ctrl + Y
C. Ctrl + X
D. Ctrl + S

Q60. If you accidentally delete a paragraph of text in PowerPoint, you press Ctrl + Z to bring it back. If you change your mind and want to delete it again, which button/shortcut do you use? (Medium)
A. Undo (Ctrl + Z)
B. Redo (Ctrl + Y)
C. Preview Button
D. Flash Fill (Ctrl + E)`;

const answerKeyText = `1	B	Easy	Entrance brings objects onto the slide screen.
2	C	Easy	Emphasis effects change an object's appearance (pulse, spin, grow) while on screen.
3	B	Easy	Exit effects control how objects disappear off screen.
4	B	Easy	Motion Paths move objects along predefined or custom path lines.
5	B	Medium	Zooming onto the slide is an Entrance effect.
6	C	Medium	Spinning while staying on screen is an Emphasis effect.
7	B	Medium	Flying off the edge of the slide is an Exit effect.
8	C	Easy	PowerPoint features 4 animation categories: Entrance, Emphasis, Exit, Motion Paths.
9	C	Easy	Animation Painter copies animations from one object to another.
10	B	Challenging	Double-clicking Animation Painter keeps it active to apply to multiple objects.
11	B	Easy	Preview allows testing animations without launching full Slide Show mode.
12	B	Medium	Preview is located at the far left on both the Animations and Transitions tabs.
13	C	Easy	Movement between slides during a presentation is called a Slide Transition.
14	B	Medium	Transitions are slide-level; Animations are object-level inside a slide.
15	B	Medium	Sound, duration, and transition timing belong to the Timing group.
16	A	Medium	Fly In brings objects onto the slide (Entrance).
17	B	Medium	Disappear / Fly Out removes objects from the slide (Exit).
18	C	Challenging	Moving along a custom loop or line is a Custom Motion Path.
19	C	Easy	Lasso Select selects freehand ink drawings by drawing around them.
20	B	Medium	Drawing a lasso boundary around ink annotations selects them.
21	C	Easy	Shift key selects contiguous (adjacent) items in Windows & Photo Album.
22	B	Medium	Ctrl key selects non-contiguous (random/separate) photos.
23	B	Medium	Continuous range selection (1 to 10) uses Click First + Shift + Click Last.
24	B	Easy	Photo Album inserts collections of pictures into custom slide layouts.
25	B	Medium	Picture Layout specifies how many pictures appear on each album slide.
26	B	Easy	Printing creates physical paper copies (slides/handouts).
27	C	Easy	Print commands reside in the File tab (Backstage View).
28	B	Medium	Printed presentation sheets given to audience members are Handouts.
29	B	Medium	Handouts Layout prints multiple slides per single sheet of paper.
30	B	Challenging	Ink to Shape / Ink to Math converts handwritten shapes/formulas to clean graphics.
31	B	Easy	Flash Fill detects typing patterns and populates data automatically.
32	D	Medium	Combining first and last names automatically is a classic Flash Fill task.
33	B	Easy	Flash Fill is located in the Data Tools group on the Data Tab.
34	A	Medium	Flash Fill is also under Home Tab -> Editing -> Fill -> Flash Fill.
35	B	Challenging	Shortcut for Flash Fill in Excel is Ctrl + E.
36	B	Easy	Custom List lets you create user-defined data series for auto-filling.
37	A	Medium	Days and months are pre-configured Default Custom Lists.
38	A	Challenging	Path: File -> Options -> Advanced -> Edit Custom Lists.
39	C	Medium	AutoFill populates cells following the defined sequence in the Custom List.
40	A	Challenging	Flash Fill analyzes pattern examples; Custom Lists follow fixed sequence lists.
41	B	Medium	Months auto-completing is driven by Built-in Custom Lists.
42	B	Medium	Flash Fill excels at string manipulation (combining, splitting, reformatting text).
43	B	Easy	Default font size in Excel is 11 pt.
44	C	Medium	Default typeface font in modern Excel is Calibri.
45	B	Easy	AutoFit Column Width resizes columns to accommodate content.
46	B	Medium	Double-clicking the column header right boundary triggers AutoFit.
47	A	Challenging	Menu path: Home -> Cells -> Format -> AutoFit Column Width.
48	B	Easy	Merge & Center combines cells and centers text content.
49	B	Challenging	Merge Across merges cells horizontally per row individually.
50	C	Medium	Merge Cells combines cells without changing text alignment.
51	B	Challenging	Excel keeps only top-left cell data when merging multiple cells with values.
52	B	Easy	Unmerge Cells splits merged cells back to individual cells.
53	B	Easy	Clicking the New Sheet (+) plus button adds a new worksheet instantly.
54	A	Medium	Right-clicking a sheet tab -> Insert -> Worksheet is an alternative method.
55	A	Challenging	Keyboard shortcut to insert a new worksheet is Shift + F11.
56	C	Easy	Right-click tab -> Delete removes a worksheet.
57	B	Challenging	Worksheet deletion is permanent and cannot be undone using Ctrl+Z.
58	B	Easy	Redo re-applies the last undone action.
59	B	Easy	Shortcut for Redo is Ctrl + Y.
60	B	Medium	Redo (Ctrl + Y) re-applies an action after Undo (Ctrl + Z) was pressed.`;

const parseData = (): Question[] => {
  const blocks = questionsText.trim().split(/\n\s*\n/);
  const answers = answerKeyText.trim().split('\n').map(line => {
    const parts = line.split('\t');
    return {
      id: parseInt(parts[0]),
      answer: parts[1],
      difficulty: parts[2],
      explanation: parts[3]
    };
  });

  return blocks.map(block => {
    const lines = block.split('\n').map(l => l.trim());
    const firstLine = lines[0];
    const match = firstLine.match(/Q(\d+)\.\s*(.*)/);
    const id = match ? parseInt(match[1]) : 0;
    
    let text = match ? match[2] : firstLine;
    text = text.replace(/\s*\((Easy|Medium|Challenging)\)$/i, '');

    const optionsText = lines.slice(1);
    const options = optionsText.map(opt => opt.replace(/^[A-D]\.\s*/, ''));

    const answerInfo = answers.find(a => a.id === id);
    const optionMap: Record<string, number> = { 'A': 0, 'B': 1, 'C': 2, 'D': 3 };
    const correctIndex = answerInfo ? optionMap[answerInfo.answer] : 0;

    return {
      id,
      text,
      options,
      correctOptionIndex: correctIndex,
      difficulty: answerInfo?.difficulty || 'Easy',
      explanation: answerInfo?.explanation || ''
    };
  });
};

export const allQuestions = parseData();

export const getRandomQuestions = (count: number): Question[] => {
  const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

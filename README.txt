INVESTMENT PORTFOLIO PLANNER
Version 1.0.0

Six-page interactive HTML learning project built on the Miniature Garden Designer / Ulipsu project framework.

Pages
1. Project introduction
2. Understand investment options
3. Select an investor: Rohit, Chavan or Geetha
4. Build a portfolio using allocation sliders
5. Explain why the portfolio fits the investor
6. Review and download a PDF portfolio report

Sample investor information and portfolio allocations are fictional educational examples. They are not personal investment recommendations. Returns are not guaranteed.

Run
Open index.html in a modern browser, or publish the extracted package to a static web host such as GitHub Pages.
Keep the assets folder and index.html in the same directory.

Version 1.0.1 updates
- Page 2 now shows only Fixed deposit, Gold, Stocks, Bonds and Nifty Index.
- Page 3 investor ask/need text is larger for readability.
- Page 4 allocation sliders begin at 0% for every category. Learners must analyse the selected investor's risk level, goal and time horizon and create their own 100% allocation.


Version 1.0.2 updates:
- Page 2 now follows the L3FE15 Project Sample 1 investment comparison table.
- Investor selector card text wraps within the cards.
- Investor risk labels use Low, Moderate and High.
- Portfolio builder now uses the same five investment types: Fixed Deposit (FD), Gold, Stocks, Bonds and NIFTY Index.


Version 1.0.3 updates:
- Page 1 introduction updated with the exact learner-facing wording supplied by the user.


Version 1.0.5 updates:
- Added assets/audio folder.
- Added narration script for Pages 1–4 and suggested MP3 filenames.
- Audio files have not been recorded or connected to playback yet.


Version 1.1.0 updates (UI redesign):
- New visual design from start to end, built for the 1920x1080 stage: larger, consistent
  type scale (headings 50-84px, body 24-30px, nothing below 17px), white cards with soft
  shadows, a cleaner header and footer, and better use of the full screen width.
- One colour and icon per investment option (FD green, Gold amber, Stocks coral, Bonds blue,
  NIFTY purple), used in the table, sliders, donut charts, legends, tables and PDF.
- Start screen and introduction: hero layout with a portfolio illustration and a 4-step
  overview on the start screen.
- Page 2: options table with icons, return pills and colour-coded risk chips.
- Page 3: larger investor cards; front shows age, risk and goal; back uses fact tiles.
- Page 4: three-column workshop (plan settings, sliders, live mix). Sliders fill in the
  option's colour and show the monthly rupee amount for each option.
- Page 5: allocation summary beside five question rows, each with a full-width answer box.
- Page 6: summary tiles, a clearer calculation table and a redesigned goal-check dialog with
  a progress bar toward the goal.
- Review, warning dialogs and the completion screen restyled to match.
- Removed viewport media queries that switched the layout on small screens even though the
  stage is always 1920x1080 and scaled.
- Removed unused Miniature Garden Designer images (~5 MB), kit.js and old theme CSS.
- No learning content, rules or scoring were changed.

RODL
A responsive web drawing game / interactive website prototype, with an in-game shop interface.
Live Demo: https://el0114.github.io/RODL/ :contentReference[oaicite:0]{index=0}
---
Table of Contents
- [Description](#description)  
- [Features](#features)  
- [Installation / Setup](#installation--setup)  
- [Usage](#usage)  
- [Project Structure](#project-structure)  
- [Technologies](#technologies)  
- [Contributing](#contributing)  
- [License](#license)  
---
Description
RODL is a web-based interactive project that combines a drawing game with a responsive website, including an in-game shop and top-up interface. The aim is to provide both entertainment (drawing gameplay) and an integrated shopping component for in-game items.
---
Features
- Responsive UI for different screen sizes  
- Real-time or web-based drawing functionality  
- Shop page where users can browse and “purchase” items  
- Top-up interface for adding credits or game balance  
- Static site + simple server logic (via `server.js`)  
---
🖥️ How to Run the Server Locally
Follow these steps to properly install, open, and run the RODL project on your local machine:
1. Install Node.js
Check if Node.js is already installed:
  node -v
  npm -v

2. Download or Clone the Project
  Option 1: Clone the repository using Git:
    git clone https://github.com/EL0114/RODL.git
  Option 2: Click Code → Download ZIP on the GitHub page, then extract the ZIP file to your desired folder.

3. Open the Project in Visual Studio Code
  Launch Visual Studio Code.
  Click File → Open Folder, and select the RODL folder you downloaded or cloned.
  Once opened, you should see files like index.html, server.js, shop.html, and RODL.js in the Explorer panel.
4. Install Dependencies (if applicable)
    Open the VS Code terminal (Ctrl + ~) and check if a package.json file exists.
    If it does, run:
    npm install
5. Run the Local Server
  In VS Code’s terminal, start the server manually:
  node server.js
  ** Change the folder directory to the project directory using the VSCode terminal or Windows Terminal(CMD):
  **type in the terminal: example: cd C:\Users\JN\Desktop\RODL\RODL-main (open the project folder you have downloaded on your pc and copy the path)

6. Stop the Server
  If you ran node server.js in the terminal, stop it by pressing:
  CTRL + C

Project live link: https://el0114.github.io/RODL/

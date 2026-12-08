<?php

session_start();

if (!isset($_SESSION["logged_in"])) {

    header("Location: login.php");
    exit();

}

?>

<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Chesters SUPER DUPER COOL Task Manager</title>

    <link rel="stylesheet" href="style.css">

</head>


<body>

    <div class="top-container">

        <div class="left-panel">


            <header class="top-banner">

                <h1>Chester's Super Cool Task Manager!</h1>

            </header>

            <!--task layout is shown here-->

            <div class="input-section">

                <input type="text" id="taskInput" placeholder="Enter Task">

                <input type="number" id="taskTimer" placeholder="Minutes" min="1">

                <input type="file" id="taskImage">

                <button id="addTaskBtn"> Add Task </button>

            </div>

        </div>

        <!-- controls the chester image you see in the corner -->

        <div class="chester-area">

            <img src="img/chester_normal.png" alt="chester_sprite" id="chester">

            <div id="speechBubble">yo welcome back</div>

        </div>

    </div>

    <!-- task list ye -->

    <ul id="taskList"></ul>

    <div class="bottom-container">

        <div class="stats">

            <h3>Total:<span id="totalTasks">0</span></h3>

            <h3>Completed:<span id="completedTasks">0</span></h3>

            <h3>Remaining:<span id="remainingTasks">0</span></h3>

            <h3>Completion Rate:<span id="completionRate">0%</span></h3>

        </div>




        <!-- controls the themes and was annoying to set up tbh -->

        <div class="theme-controls">

            <h3>Theme Controls</h3>

            <button id="lightTheme">Light</button>

            <button id="darkTheme">Dark</button>

            <br><br>

            <input type="color" id="colorPicker">

            <br><br>

            <input type="file" id="backgroundImage">

            <br><br>

            <button id="removeBackground">Remove Background</button>

        </div>

    </div>

    <div class="clear-container">

        <button id="clearAll">Clear All Unpinned Tasks</button>

    </div>

    <div class="clear-container">

    <a href="logout.php"><button>Logout</button></a>

</div>

    <script src="script.js"></script>

</body>

</html>

















































<!--

COURSE CHAPTERS USED IN HTML


CHAPTER 2 - HOW THE WEB WORKS

Used For:
- Linking CSS and JavaScript files
- Loading Chester image files
- Loading uploaded image resources

Examples:
<link rel="stylesheet">
<script src="script.js">
<img>


-----------------------------------------------------

CHAPTER 3 - HTML INTRODUCTION

Used For:
- HTML page structure
- Headings
- Div containers
- Images
- Lists
- Comments
- Attributes

Examples:

<html>
<head>
<body>

<h1>
<h3>

<div>

<img>

<ul>

<header>

Comments throughout HTML


-----------------------------------------------------

CHAPTER 5 - FORMS & USER INPUT

Used For:
- User input fields
- Buttons
- File uploads
- Color picker

Examples:

<input type="text">

<input type="number">

<input type="file">

<input type="color">

<button>

Task input area
Theme controls
Image uploads

-->

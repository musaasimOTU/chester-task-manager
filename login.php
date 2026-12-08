<?php
session_start();

$error = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $username = $_POST["username"];
    $password = $_POST["password"];

    $users = [
        "admin" => "4D31N",
        "musa" => "asim123",
        "chester" => "thebestone"
    ];

    if (isset($users[$username]) && $users[$username] === $password) {

        $_SESSION["logged_in"] = true;
        $_SESSION["username"] = $username;

        header("Location: index.php");
        exit();

    } else {

        $error = "Invalid username or password.";

    }
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Chester Task Manager.</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

    <h1>Welcome Back User! Please sign in to have Chester assist you.</h1>

    <form method="POST">

        <input type="text" name="username" placeholder="Username" required>

        <br><br>

        <input type="password" name="password" placeholder="Password" required>

        <br><br>

        <button type="submit">Login</button>

    </form>

    <p><?php echo $error; ?></p>

</body>

</html>
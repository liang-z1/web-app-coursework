<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "db_test03_24009722";

$conn = mysqli_connect($servername, $username, $password, $dbname);

$fullname = $_POST["fullname"];
$email = $_POST["email"];
$age = $_POST["age"];

$sql = "INSERT INTO users (fullname, email, age) VALUES ('$fullname', '$email', '$age')";
mysqli_query($conn, $sql);

mysqli_close($conn);
echo "Saved";
?>

<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "db_test03_<24009722>";

$conn = mysqli_connect($servername, $username, $password, $dbname);

if ($conn) {
    echo "connect successfully to db_test03_<24009722> ";
} else {
    echo "Connection failed";
}
?>

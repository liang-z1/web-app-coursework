using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Assignment1.Forms
{
    public static class AppData
    {
        public static List<User> Users = new List<User>();
        public static List<TaskItem> Tasks = new List<TaskItem>();
        public static User CurrentUser = null;
    }
}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Assignment1.Forms
{
    public partial class DashboardForm : Form
    {
        public DashboardForm()
        {
            InitializeComponent();
            lblWelcome.Text = $"Welcome, {AppData.CurrentUser.Name} ({AppData.CurrentUser.Role})";
            btnAddTask.Visible = btnDeleteTask.Visible = AppData.CurrentUser.Role == UserRole.Admin;
        }

        private void btnViewTasks_Click(object sender, EventArgs e) => new TaskForm().Show();
        private void btnAddTask_Click(object sender, EventArgs e) => new AddTaskForm().ShowDialog();
        private void btnDeleteTask_Click(object sender, EventArgs e) => new DeleteTaskForm().ShowDialog();
    }
}

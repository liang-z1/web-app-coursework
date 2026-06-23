using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Assignment1.Forms
{
    partial class DashboardForm
    {
        private System.Windows.Forms.Label lblWelcome;
        private System.Windows.Forms.Button btnViewTasks;
        private System.Windows.Forms.Button btnAddTask;
        private System.Windows.Forms.Button btnDeleteTask;

        private void InitializeComponent()
        {
            this.lblWelcome = new System.Windows.Forms.Label();
            this.btnViewTasks = new System.Windows.Forms.Button();
            this.btnAddTask = new System.Windows.Forms.Button();
            this.btnDeleteTask = new System.Windows.Forms.Button();

            // lblWelcome
            this.lblWelcome.Location = new System.Drawing.Point(20, 20);
            this.lblWelcome.Size = new System.Drawing.Size(350, 30);
            this.lblWelcome.Font = new System.Drawing.Font("Arial", 10F, System.Drawing.FontStyle.Bold);

            // btnViewTasks
            this.btnViewTasks.Location = new System.Drawing.Point(30, 70);
            this.btnViewTasks.Size = new System.Drawing.Size(150, 40);
            this.btnViewTasks.Text = "View All Tasks";
            this.btnViewTasks.Click += new System.EventHandler(this.btnViewTasks_Click);

            // btnAddTask
            this.btnAddTask.Location = new System.Drawing.Point(200, 70);
            this.btnAddTask.Size = new System.Drawing.Size(150, 40);
            this.btnAddTask.Text = "Add Task";
            this.btnAddTask.Click += new System.EventHandler(this.btnAddTask_Click);

            // btnDeleteTask
            this.btnDeleteTask.Location = new System.Drawing.Point(30, 130);
            this.btnDeleteTask.Size = new System.Drawing.Size(150, 40);
            this.btnDeleteTask.Text = "Delete Task";
            this.btnDeleteTask.Click += new System.EventHandler(this.btnDeleteTask_Click);

            // Add controls
            this.Controls.Add(this.lblWelcome);
            this.Controls.Add(this.btnViewTasks);
            this.Controls.Add(this.btnAddTask); // Visible for admin only!
            this.Controls.Add(this.btnDeleteTask); // Visible for admin only!
            this.Text = "Dashboard";
            this.ClientSize = new System.Drawing.Size(400, 200);
        }
    }

}

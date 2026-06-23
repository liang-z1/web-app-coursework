using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Assignment1.Forms
{
    partial class AddTaskForm
    {
        private System.Windows.Forms.TextBox txtTitle;
        private System.Windows.Forms.TextBox txtDescription;
        private System.Windows.Forms.ComboBox cmbPriority;
        private System.Windows.Forms.DateTimePicker dtpDeadline;
        private System.Windows.Forms.Button btnAdd;

        private void InitializeComponent()
        {
            this.txtTitle = new System.Windows.Forms.TextBox();
            this.txtDescription = new System.Windows.Forms.TextBox();
            this.cmbPriority = new System.Windows.Forms.ComboBox();
            this.dtpDeadline = new System.Windows.Forms.DateTimePicker();
            this.btnAdd = new System.Windows.Forms.Button();

            // txtTitle
            this.txtTitle.Location = new System.Drawing.Point(30, 30);
            this.txtTitle.Size = new System.Drawing.Size(300, 24);

            // txtDescription
            this.txtDescription.Location = new System.Drawing.Point(30, 70);
            this.txtDescription.Size = new System.Drawing.Size(300, 80);
            this.txtDescription.Multiline = true;

            // cmbPriority
            this.cmbPriority.Location = new System.Drawing.Point(30, 170);
            this.cmbPriority.Size = new System.Drawing.Size(140, 24);

            // dtpDeadline
            this.dtpDeadline.Location = new System.Drawing.Point(30, 210);
            this.dtpDeadline.Size = new System.Drawing.Size(200, 24);

            // btnAdd
            this.btnAdd.Location = new System.Drawing.Point(30, 250);
            this.btnAdd.Size = new System.Drawing.Size(120, 30);
            this.btnAdd.Text = "Add Task";
            this.btnAdd.Click += new System.EventHandler(this.btnAdd_Click);

            // Add controls
            this.Controls.Add(this.txtTitle);
            this.Controls.Add(this.txtDescription);
            this.Controls.Add(this.cmbPriority);
            this.Controls.Add(this.dtpDeadline);
            this.Controls.Add(this.btnAdd);
            this.Text = "Add Task";
            this.ClientSize = new System.Drawing.Size(360, 300);
        }
    }
}

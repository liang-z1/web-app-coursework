using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Assignment1.Forms
{
    partial class TaskForm
    {
        private System.Windows.Forms.DataGridView dgvTasks;
        private System.Windows.Forms.Button btnUpdateStatus;
        private System.Windows.Forms.ComboBox cmbStatus;

        private void InitializeComponent()
        {
            this.dgvTasks = new System.Windows.Forms.DataGridView();
            this.btnUpdateStatus = new System.Windows.Forms.Button();
            this.cmbStatus = new System.Windows.Forms.ComboBox();

            // dgvTasks
            this.dgvTasks.Location = new System.Drawing.Point(20, 20);
            this.dgvTasks.Size = new System.Drawing.Size(550, 250);
            this.dgvTasks.SelectionMode = DataGridViewSelectionMode.FullRowSelect;
            this.dgvTasks.MultiSelect = false;

            // cmbStatus
            this.cmbStatus.Location = new System.Drawing.Point(20, 290);
            this.cmbStatus.Size = new System.Drawing.Size(120, 24);

            // btnUpdateStatus
            this.btnUpdateStatus.Location = new System.Drawing.Point(160, 290);
            this.btnUpdateStatus.Size = new System.Drawing.Size(120, 30);
            this.btnUpdateStatus.Text = "Update Status";
            this.btnUpdateStatus.Click += new System.EventHandler(this.btnUpdateStatus_Click);

            // Add controls
            this.Controls.Add(this.dgvTasks);
            this.Controls.Add(this.cmbStatus);
            this.Controls.Add(this.btnUpdateStatus);
            this.Text = "Task List";
            this.ClientSize = new System.Drawing.Size(600, 340);
        }
    }
}

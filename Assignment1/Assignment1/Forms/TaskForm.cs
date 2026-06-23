using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Assignment1.Forms
{
    public partial class TaskForm : Form
    {
        public TaskForm()
        {
            InitializeComponent();
            dgvTasks.DataSource = AppData.Tasks;
            cmbStatus.Items.AddRange(new[] { "Pending", "Completed" });
        }

        private void btnUpdateStatus_Click(object sender, EventArgs e)
        {
            if (dgvTasks.SelectedRows.Count == 0) return;
            var selectedTask = (TaskItem)dgvTasks.SelectedRows[0].DataBoundItem;
            selectedTask.Status = cmbStatus.SelectedItem.ToString();
            dgvTasks.Refresh();
        }
    }
}

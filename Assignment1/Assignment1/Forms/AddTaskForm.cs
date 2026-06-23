using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Assignment1.Forms
{
    public partial class AddTaskForm : Form
    {
        public AddTaskForm()
        {
            InitializeComponent();
            cmbPriority.Items.AddRange(new[] { "High", "Medium", "Low" });
        }

        private void btnAdd_Click(object sender, EventArgs e)
        {
            var task = new TaskItem
            {
                Title = txtTitle.Text,
                Description = txtDescription.Text,
                Priority = cmbPriority.Text,
                Deadline = dtpDeadline.Value,
                Status = "Pending"
            };
        }

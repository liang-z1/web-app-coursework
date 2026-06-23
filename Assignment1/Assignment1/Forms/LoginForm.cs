using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Assignment1.Forms
{
    public partial class LoginForm : Form
    {
        public LoginForm()
        {
            InitializeComponent();
            cmbSignupRole.Items.AddRange(new[] { "Admin", "Employee" });
        }

        private void btnSignup_Click(object sender, EventArgs e)
        {
            var user = new User
            {
                Name = txtSignupName.Text,
                Email = txtSignupEmail.Text,
                ID = txtSignupID.Text,
                Password = txtSignupPass.Text,
                Role = cmbSignupRole.SelectedItem.ToString() == "Admin" ? UserRole.Admin : UserRole.Employee
            };
            AppData.Users.Add(user);
            MessageBox.Show("Signup successful! Please login.");
        }

        private void btnLogin_Click(object sender, EventArgs e)
        {
            var user = AppData.Users.FirstOrDefault(u =>
                u.ID == txtLoginID.Text && u.Password == txtLoginPass.Text);

            if (user != null)
            {
                AppData.CurrentUser = user;
                Hide();
                new DashboardForm().Show();
            }
            else
            {
                MessageBox.Show("Login failed. Check your ID and password.");
            }
        }
    }

}

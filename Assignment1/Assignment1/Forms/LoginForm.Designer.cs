using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Assignment1.Forms
{
    partial class LoginForm
    {
        private System.Windows.Forms.TabControl tabControl;
        private System.Windows.Forms.TabPage tabLogin;
        private System.Windows.Forms.TabPage tabSignup;
        private System.Windows.Forms.TextBox txtLoginID;
        private System.Windows.Forms.TextBox txtLoginPass;
        private System.Windows.Forms.Button btnLogin;
        private System.Windows.Forms.TextBox txtSignupName;
        private System.Windows.Forms.TextBox txtSignupEmail;
        private System.Windows.Forms.TextBox txtSignupID;
        private System.Windows.Forms.TextBox txtSignupPass;
        private System.Windows.Forms.ComboBox cmbSignupRole;
        private System.Windows.Forms.Button btnSignup;

        private void InitializeComponent()
        {
            this.tabControl = new System.Windows.Forms.TabControl();
            this.tabLogin = new System.Windows.Forms.TabPage();
            this.tabSignup = new System.Windows.Forms.TabPage();
            this.txtLoginID = new System.Windows.Forms.TextBox();
            this.txtLoginPass = new System.Windows.Forms.TextBox();
            this.btnLogin = new System.Windows.Forms.Button();
            this.txtSignupName = new System.Windows.Forms.TextBox();
            this.txtSignupEmail = new System.Windows.Forms.TextBox();
            this.txtSignupID = new System.Windows.Forms.TextBox();
            this.txtSignupPass = new System.Windows.Forms.TextBox();
            this.cmbSignupRole = new System.Windows.Forms.ComboBox();
            this.btnSignup = new System.Windows.Forms.Button();

            // TabControl
            this.tabControl.Controls.Add(this.tabLogin);
            this.tabControl.Controls.Add(this.tabSignup);
            this.tabControl.Location = new System.Drawing.Point(12, 12);
            this.tabControl.Size = new System.Drawing.Size(400, 250);

            // Login Tab
            this.tabLogin.Text = "Login";
            this.tabLogin.Controls.Add(this.txtLoginID);
            this.tabLogin.Controls.Add(this.txtLoginPass);
            this.tabLogin.Controls.Add(this.btnLogin);

            // txtLoginID
            this.txtLoginID.Location = new System.Drawing.Point(50, 40);

            // txtLoginPass
            this.txtLoginPass.Location = new System.Drawing.Point(50, 80);
            this.txtLoginPass.UseSystemPasswordChar = true;
            // btnLogin
            this.btnLogin.Location = new System.Drawing.Point(50, 120);
            this.btnLogin.Text = "Login";
            this.btnLogin.Click += new System.EventHandler(this.btnLogin_Click);

            // Signup Tab
            this.tabSignup.Text = "Signup";
            this.tabSignup.Controls.Add(this.txtSignupName);
            this.tabSignup.Controls.Add(this.txtSignupEmail);
            this.tabSignup.Controls.Add(this.txtSignupID);
            this.tabSignup.Controls.Add(this.txtSignupPass);
            this.tabSignup.Controls.Add(this.cmbSignupRole);
            this.tabSignup.Controls.Add(this.btnSignup);

            // txtSignupName
            this.txtSignupName.Location = new System.Drawing.Point(50, 20);
            // txtSignupEmail
            this.txtSignupEmail.Location = new System.Drawing.Point(50, 60);
            // txtSignupID
            this.txtSignupID.Location = new System.Drawing.Point(50, 100);
            // txtSignupPass
            this.txtSignupPass.Location = new System.Drawing.Point(50, 140);
            this.txtSignupPass.UseSystemPasswordChar = true;
            // cmbSignupRole
            this.cmbSignupRole.Location = new System.Drawing.Point(50, 180);
            this.cmbSignupRole.Size = new System.Drawing.Size(120, 24);
            // btnSignup
            this.btnSignup.Location = new System.Drawing.Point(50, 220);
            this.btnSignup.Text = "Signup";
            this.btnSignup.Click += new System.EventHandler(this.btnSignup_Click);

            // Add controls to form
            this.Controls.Add(this.tabControl);
            this.Text = "Task App - Login / Signup";
            this.ClientSize = new System.Drawing.Size(430, 280);
        }
    }
}

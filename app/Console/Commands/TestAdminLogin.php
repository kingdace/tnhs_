<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class TestAdminLogin extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'test:admin-login';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Test admin user login credentials';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Testing Admin Login...');
        
        // Check if admin user exists
        $adminUser = User::where('email', 'admin@admin.com')->first();
        
        if (!$adminUser) {
            $this->error('Admin user not found!');
            return 1;
        }
        
        $this->info('✓ Admin user found: ' . $adminUser->name . ' (' . $adminUser->email . ')');
        $this->info('✓ Is admin: ' . ($adminUser->is_admin ? 'Yes' : 'No'));
        
        // Test password
        $testPasswords = ['admin', 'admin123', 'password'];
        
        foreach ($testPasswords as $password) {
            if (Hash::check($password, $adminUser->password)) {
                $this->info('✓ Password found: "' . $password . '"');
                
                // Test authentication
                if (Auth::attempt(['email' => 'admin@admin.com', 'password' => $password])) {
                    $this->info('✓ Authentication successful with password: "' . $password . '"');
                    Auth::logout();
                    return 0;
                } else {
                    $this->error('✗ Authentication failed with password: "' . $password . '"');
                }
            }
        }
        
        $this->error('✗ No valid password found!');
        $this->info('Available passwords tested: ' . implode(', ', $testPasswords));
        
        return 1;
    }
}

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('news', function (Blueprint $table) {
            // Only add columns if they don't exist
            if (!Schema::hasColumn('news', 'excerpt')) {
                $table->text('excerpt')->nullable()->after('content');
            }
            if (!Schema::hasColumn('news', 'category')) {
                $table->string('category')->default('general')->after('type');
            }
            if (!Schema::hasColumn('news', 'priority')) {
                $table->enum('priority', ['normal', 'high', 'urgent'])->default('normal')->after('category');
            }
            if (!Schema::hasColumn('news', 'image_url')) {
                $table->string('image_url')->nullable()->after('priority');
            }
            if (!Schema::hasColumn('news', 'author')) {
                $table->string('author')->nullable()->after('image_url');
            }
            if (!Schema::hasColumn('news', 'featured')) {
                $table->boolean('featured')->default(false)->after('is_published');
            }
            if (!Schema::hasColumn('news', 'expiry_date')) {
                $table->timestamp('expiry_date')->nullable()->after('featured');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('news', function (Blueprint $table) {
            $table->dropColumn([
                'excerpt',
                'category', 
                'priority',
                'image_url',
                'author',
                'featured',
                'expiry_date'
            ]);
        });
    }
};

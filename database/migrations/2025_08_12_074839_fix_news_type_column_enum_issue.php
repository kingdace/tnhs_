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
            // Drop the type column completely
            $table->dropColumn('type');
        });

        Schema::table('news', function (Blueprint $table) {
            // Recreate it as a string column
            $table->string('type')->default('news')->after('content');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('news', function (Blueprint $table) {
            // Drop the string column
            $table->dropColumn('type');
        });

        Schema::table('news', function (Blueprint $table) {
            // Recreate as enum
            $table->enum('type', ['news', 'announcement'])->default('news')->after('content');
        });
    }
};

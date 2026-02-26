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
        Schema::create('mailbox', function (Blueprint $table) {
            $table->unsignedBigInteger('id')->autoIncrement()->primary();
            $table->string('firstName', 100);
            $table->string('lastName', 100);
            $table->string('email', 255);
            $table->string('subject', 255);
            $table->text('message');
            $table->unsignedInteger('admin_id')->nullable();
            $table->boolean('is_read')->default(false);
            $table->boolean('is_replied')->default(false);
            $table->timestamps();
            
            // Foreign Key (optional - can be null)
            $table->foreign('admin_id')
                  ->references('id')
                  ->on('admin')
                  ->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mailbox');
    }
};

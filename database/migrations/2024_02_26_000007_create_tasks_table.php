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
        Schema::create('tasks', function (Blueprint $table) {
            $table->unsignedBigInteger('id')->autoIncrement()->primary();
            $table->unsignedBigInteger('schedule_id');
            $table->string('title', 255);
            $table->text('description')->nullable();
            $table->enum('status', ['pending', 'done', 'cancelled'])->default('pending');
            $table->string('priority', 50)->nullable();
            $table->dateTime('due_date')->nullable();
            $table->timestamps();
            
            // Foreign Key
            $table->foreign('schedule_id')
                  ->references('id')
                  ->on('schedule')
                  ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};

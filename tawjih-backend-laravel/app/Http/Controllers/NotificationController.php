<?php

namespace App\Http\Controllers;

use App\Models\Notification as ModelsNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        return Notification::all();
        return response()->json([
            // 'notifications' => $request->notifications()->paginate(10),
            // 'unread_count' => $request->user()->unreadNotifications->count()

        ]);
    }

    public function markAsRead(Request $request, $id)
    {
        $notification = $request->user()->notifications()->where('id', $id)->first();
        
        if ($notification) {
            $notification->markAsRead();
        }
        
        return response()->json(['success' => true]);
    }
    public function markAllAsRead(Request $request)
    {
        $request->user()->unreadNotifications->markAsRead();
        return response()->json(['success' => true]);
    }

    public function destroy(Request $request)
    {
        $request->user()->notifications()->delete();
        return response()->json(['success' => true]);
    }
}

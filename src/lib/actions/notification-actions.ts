"use server"

import { auth } from "@/auth";
import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function getNotifications() {
    const session = await auth();
    if (!session?.user?.id) return { success: false, error: "Unauthorized" };

    try {
        const { data, error } = await supabase
            .from("notifications")
            .select(`
                *,
                actor:users!notifications_actor_id_fkey (id, name, image)
            `)
            .eq("user_id", session.user.id)
            .order("created_at", { ascending: false })
            .limit(50);

        if (error) throw error;
        return { success: true, notifications: data };
    } catch (error) {
        console.error("Failed to fetch notifications:", error);
        return { success: false, error: "Failed to fetch notifications" };
    }
}

export async function getUnreadNotificationCount() {
    const session = await auth();
    if (!session?.user?.id) return 0;

    try {
        const { count, error } = await supabase
            .from("notifications")
            .select("*", { count: "exact", head: true })
            .eq("user_id", session.user.id)
            .eq("is_read", false);

        if (error) throw error;
        return count || 0;
    } catch (error) {
        return 0;
    }
}

export async function markNotificationsAsRead() {
    const session = await auth();
    if (!session?.user?.id) return { success: false, error: "Unauthorized" };

    try {
        const { error } = await supabase
            .from("notifications")
            .update({ is_read: true })
            .eq("user_id", session.user.id)
            .eq("is_read", false);

        if (error) throw error;
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        return { success: false, error: "Failed to mark notifications as read" };
    }
}

export async function createNotification(params: {
    userId: string;
    type: 'like' | 'comment' | 'follow' | 'chat';
    actorId: string;
    targetId: string;
}) {
    try {
        const { error } = await supabase
            .from("notifications")
            .insert({
                user_id: params.userId,
                type: params.type,
                actor_id: params.actorId,
                target_id: params.targetId
            });
        if (error) throw error;
        return { success: true };
    } catch (error) {
        console.error("Internal Notification Error:", error);
        return { success: false };
    }
}

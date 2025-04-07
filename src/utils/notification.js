export async function createNotification(type, fromUserId, toUserId, postId = null, commentId = null) {
  try {
    const res = await fetch('http://localhost:5000/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: `ntf${Date.now()}`,
        type: type,
        fromUserId: fromUserId,
        toUserId: toUserId,
        postId: postId,
        commentId: commentId,
        createdAt: new Date().toISOString(),
        isRead: false
      }),
    });

    const addedNotification = await res.json();
    console.log(`${type} Notification added:`, addedNotification);
    return addedNotification;
  } catch (error) {
    console.error('Error creating notification:', error);
    throw error;
  }
} 
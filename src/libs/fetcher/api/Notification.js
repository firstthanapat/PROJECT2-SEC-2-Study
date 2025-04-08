export default class NotificationAPI {
  baseUrl = "";

  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  get() {
    return fetch(`${this.baseUrl}/notifications`);
  }

  post(notification) {
    return fetch(`${this.baseUrl}/notifications`, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: `ntf${Date.now()}`,
        type: notification.type,
        fromUserId: notification.fromUserId,
        toUserId: notification.toUserId,
        postId: notification.postId || null,
        commentId: notification.commentId || null,
        createdAt: new Date().toISOString(),
        isRead: false
      }),
    });
  }

  async create(type, fromUserId, toUserId, postId = null, commentId = null) {
    const notification = {
      type,
      fromUserId,
      toUserId,
      postId,
      commentId
    };
    
    const response = await this.post(notification);
    if (!response.ok) {
      throw new Error(`Failed to create notification: ${response.status}`);
    }
    return response.json();
  }
} 
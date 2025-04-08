async function getPost(url) {
  try {
    const data = await fetch(url)
    const post = await data.json()
    return post
  } catch (error) {
    throw new Error('can not get your post')
  }
}

async function addPost(url, newPost) {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newPost),
    });
    
    const data = await response.json();
    return data; 
  } catch (error) {
    throw new Error('Cannot add post');
  }
}

async function editPost(url, postId, updatedPost) {
  try {
    const response = await fetch(`${url}/${postId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedPost),
    });
    
    const data = await response.json();
    return data; 
  } catch (error) {
    throw new Error('Cannot edit post');
  }
}
async function deletePost(url, postId) {
  try {
    const response = await fetch(`${url}/${postId}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      return { message: "Post deleted successfully", id: postId };
    } else {
      throw new Error('Failed to delete post');
    }
  } catch (error) {
    throw new Error('Cannot delete post');
  }
}  
async function getDraft(url) {
  try {
    const data = await fetch(url)
    const post = await data.json()
    return post
  } catch (error) {
    throw new Error('can not get your post')
  }
}
async function addDraft(url, newPost) {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newPost),
    });
    
    const data = await response.json();
    return data; 
  } catch (error) {
    throw new Error('Cannot add post');
  }
}
async function deleteDraft(url, postId) {
  try {
    const response = await fetch(`${url}/${postId}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      return { message: "Post deleted successfully", id: postId };
    } else {
      throw new Error('Failed to delete post');
    }
  } catch (error) {
    throw new Error('Cannot delete post');
  }
}  
async function getComment(url, postId) { 
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    
    const comments = await response.json();
    
    // กรอง comments ตาม postId
    return comments.filter(comment => comment.postId === postId);
  } catch (error) {
    console.error('Error fetching comments:', error.message);
    return [];
  }
}

async function addComment(url, comment) {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(comment),
    });

    if (!response.ok) {
      throw new Error(`Failed to add comment. Status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error adding comment:', error.message);
    return { error: true, message: error.message }; 
  }
}
async function editComment(url,id, updatedComment){
  try {
    const response = await fetch(`${url}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedComment),
    });
    if (!response.ok) throw new Error(`Failed to edit comment. Status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`Error editing comment (ID: ${id}):`, error.message);
    return { error: true, message: error.message };
  }
}
async function deleteComment(url,id) {
  try {
    const response = await fetch(`${url}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error(`Failed to delete comment. Status: ${response.status}`);
    return { success: true };
  } catch (error) {
    console.error(`Error deleting comment (ID: ${id}):`, error.message);
    return { error: true, message: error.message };
  }
}
async function getPostById(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Post Not Found");
  }
  return await res.json();
}

async function addReport(url, reportData) {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(reportData),
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Cannot submit report');
  }
}

async function getReports(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Cannot fetch reports');
  }
}

async function updateReportStatus(url, reportId, status) {
  try {
    const response = await fetch(`${url}/${reportId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Cannot update report status');
  }
}


async function getlike(url, postId) {
  try {
    const response = await fetch(`${url}/posts/${postId}`);
    
    return await response.json();  // ดึงข้อมูลเป็น JSON
  } catch (error) {
    console.error('Error fetching likes:', error.message);
    return 0;  // คืนค่า default เป็น 0 หากเกิดข้อผิดพลาด
  }
}

 async function updateLike(url, postId, updatedPostData) {
  try {
    const response = await fetch(`${url}/posts/${postId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedPostData),
    });

    if (!response.ok) {
      throw new Error(`PUT failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error in updateLike PUT:", error.message);
    return null;
  }
}

export { 
  getPost, addPost, deletePost, editPost, 
  getDraft, addDraft, deleteDraft, 
  getComment, addComment, editComment, deleteComment, getPostById,
  addReport, getReports, updateReportStatus, getlike, updateLike
}
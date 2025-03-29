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
async function getComment(url) { 
  try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      
      const comment = await response.json(); 
      return comment;
  } catch (error) {
      console.error('Error fetching comment:', error.message);
      return { error: true, message: error.message };
  }
}
async function addComment(comment) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(comment),
    });
    if (!response.ok) throw new Error(`Failed to add comment. Status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Error adding comment:', error.message);
    return { error: true, message: error.message };
  }
}
async function editComment(id, updatedComment){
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
async function deleteComment(id) {
  try {
    const response = await fetch(`${url}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error(`Failed to delete comment. Status: ${response.status}`);
    return { success: true };
  } catch (error) {
    console.error(`Error deleting comment (ID: ${id}):`, error.message);
    return { error: true, message: error.message };
  }
}
export { getPost, addPost, deletePost, editPost,getComment,addComment,editComment,deleteComment }
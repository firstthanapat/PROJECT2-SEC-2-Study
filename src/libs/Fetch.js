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

export { 
  getComment, addComment, editComment, deleteComment, getPostById,
  addReport, getReports, updateReportStatus,
}
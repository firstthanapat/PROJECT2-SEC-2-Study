async function getPost(url) {
    try {
      const data = await fetch(url)
      const post = await data.json()
      return post
    } catch (error) {
      throw new Error('can not get your post')
    }
  }

  async function getHashtags(url) {
    try {
      const response = await fetch(url);
      const data = await response.json();
      return data.hashtags; // ดึงข้อมูลแฮชแท็กจาก db.json
    } catch (error) {
      throw new Error('Cannot get hashtags');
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
      return data; // ข้อมูลที่ได้รับจากการเพิ่มโพสต์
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
      return data; // ข้อมูลโพสต์ที่ได้รับการแก้ไข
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
        return { message: "Post deleted successfully" }; // คำตอบเมื่อลบโพสต์สำเร็จ
      } else {
        throw new Error('Failed to delete post');
      }
    } catch (error) {
      throw new Error('Cannot delete post');
    }
  }    
export { getPost, getHashtags, addPost, deletePost }

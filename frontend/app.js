const apiUrl = "http://localhost:5000/api/blogs";
      let editBlogId = null;

      // Fetch and display blogs
      async function loadBlogs() {
        const res = await fetch(apiUrl);
        const blogs = await res.json();
        document.getElementById("blogs").innerHTML = blogs
          .map(
            (b) => `
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">${b.title}</h5>
              <p class="card-text">${b.content}</p>
              <small class="text-muted">${new Date(
                b.created_at
              ).toLocaleString()}</small>
              <div class="mt-2">
                <button class="btn btn-sm btn-warning" onclick="editBlog(${
                  b.id
                }, '${b.title}', '${b.content}')">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteBlog(${
                  b.id
                })">Delete</button>
              </div>
            </div>
          </div>
        `
          )
          .join("");
      }

      // Add new blog
      document
        .getElementById("blogForm")
        .addEventListener("submit", async (e) => {
          e.preventDefault();
          const title = document.getElementById("title").value;
          const content = document.getElementById("content").value;

          await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, content }),
          });
          loadBlogs();
          e.target.reset();
        });

      // Edit blog (fill form)
      function editBlog(id, title, content) {
        document.getElementById("title").value = title;
        document.getElementById("content").value = content;
        editBlogId = id;
        document.getElementById("updateBtn").classList.remove("d-none");
      }

      // Update blog
      document
        .getElementById("updateBtn")
        .addEventListener("click", async () => {
          const title = document.getElementById("title").value;
          const content = document.getElementById("content").value;

          await fetch(`${apiUrl}/${editBlogId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, content }),
          });

          editBlogId = null;
          document.getElementById("blogForm").reset();
          document.getElementById("updateBtn").classList.add("d-none");
          loadBlogs();
        });

      // Delete blog
      async function deleteBlog(id) {
        await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
        loadBlogs();
      }

      loadBlogs();
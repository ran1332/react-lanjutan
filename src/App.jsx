import { BrowserRouter, Route, Routes } from "react-router-dom"
import PublicLayout from "./layouts/public"
import Home from "./pages/public"
import Books from "./pages/public/books"
import Login from "./pages/auth/login"
import Register from "./pages/auth/register"
import AdminLayout from "./layouts/admin"
import Dashboard from "./pages/admin"
import AdminBook from "./pages/admin/books"
import BookCreate from "./pages/admin/books/create"
import AdminGenre from "./pages/admin/genre"
import GenreCreate from "./pages/admin/genre/create"
import AdminAuthor from "./pages/admin/author"
import AuthorCreate from "./pages/admin/author/create"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* public */}
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="books" element={<Books />} />
          </Route>

          {/* auth */}
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* admin */}
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />

            <Route path="books">
              <Route index element={<AdminBook />} />
              <Route path="create" element={<BookCreate />} />
            </Route>

            <Route path="genres">
              <Route index element={<AdminGenre />} />
              <Route path="create" element={<GenreCreate />} />
            </Route>

            <Route path="authors">
              <Route index element={<AdminAuthor />} />
              <Route path="create" element={<AuthorCreate />} />
            </Route>
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

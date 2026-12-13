import {
    createContext, useCallback,
    useState,
    type ReactNode,
} from "react";
import type { BlogContextType, postModel } from "../types/Blog";
import {
    createPost,
    updatePost,
    deletePost,
    likePost,
    addComment,
    getAllBlogs,
    getDetailedBlog,
    getProfilePosts,
} from "../services/Blog";

export const BlogContext = createContext<BlogContextType | undefined>(undefined);

export const BlogProvider = ({ children }: { children: ReactNode }) => {
    const [blogs, setBlogs] = useState<postModel[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    const fetchBlogs = useCallback(async () => {
        setLoading(true);
        try {
            const res = await getAllBlogs(1, 100); // or (currentPage, pageSize)
            setBlogs(res.posts);
        } finally {
            setLoading(false);
        }
    }, []);

    return (
        <BlogContext.Provider
            value={{
                blogs,
                setBlogs,
                loading,
                fetchBlogs,
                getDetailedBlog,
                createPost,
                updatePost,
                deletePost,
                likePost,
                addComment,
                getProfilePosts,
            }}
        >
            {children}
        </BlogContext.Provider>
    );
};

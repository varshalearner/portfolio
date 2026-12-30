/** Posts live in one table. This tag moves a post from the blog to the Learning AI page. */
export const LEARNING_TAG = "learning-ai";
export const LEARNING_PATH = "/learning-ai";

export function isLearningNote(post: { tags: string[] }): boolean {
  return post.tags.includes(LEARNING_TAG);
}

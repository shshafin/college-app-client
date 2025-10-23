import { Button } from "@heroui/button";
import Link from "next/link";
import { IPost } from "@/src/types";
import Container from "@/src/components/UI/Container";
import Card from "@/src/components/UI/Card";
import { getRecentPosts } from "@/src/services/RecentPosts";

export default async function recentPosts() {
  return (
    <Container>
      <h1>recent posts</h1>
    </Container>
  );
}

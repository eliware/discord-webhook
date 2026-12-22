function addQueryOptions(target, { wait, threadId }) {
  target.searchParams.delete("wait");
  target.searchParams.delete("thread_id");
  if (wait !== undefined) target.searchParams.set("wait", String(Boolean(wait)));
  if (threadId !== undefined) target.searchParams.set("thread_id", String(threadId));
}

export default addQueryOptions;

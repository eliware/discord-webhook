const MAX_TIMER_DELAY = 2_147_483_647;

function createAbortControl(timeoutMs, callerSignal) {
  const controller = new AbortController();
  let rejectAbort;
  const aborted = new Promise((_, reject) => {
    rejectAbort = () => {
      const error = new Error("Request aborted.");
      error.name = "AbortError";
      reject(error);
    };
    controller.signal.addEventListener("abort", rejectAbort, { once: true });
  });
  let timer;
  let remaining = timeoutMs;
  const schedule = () => {
    const delay = Math.min(remaining, MAX_TIMER_DELAY);
    timer = setTimeout(() => {
      remaining -= delay;
      if (remaining > 0) schedule();
      else controller.abort();
    }, delay);
  };
  schedule();
  const onAbort = () => controller.abort();
  if (callerSignal?.aborted) controller.abort();
  else callerSignal?.addEventListener("abort", onAbort, { once: true });

  return {
    signal: controller.signal,
    aborted,
    cleanup() {
      clearTimeout(timer);
      controller.signal.removeEventListener("abort", rejectAbort);
      callerSignal?.removeEventListener("abort", onAbort);
    },
  };
}

export default createAbortControl;

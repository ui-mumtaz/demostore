// Plays the open connection to the server. A test sends the messages by hand.
export class FakeEventSource {
  static last: FakeEventSource;
  closed = false;
  onmessage: ((event: { data: string }) => void) | null = null;

  constructor(readonly url: string) {
    FakeEventSource.last = this;
  }

  send(numbers: Record<number, number>): void {
    this.onmessage?.({ data: JSON.stringify(numbers) });
  }

  close(): void {
    this.closed = true;
  }
}

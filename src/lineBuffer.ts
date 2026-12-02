/**
 * Splits streamed text output into lines.
 * Accepts both CR+LF and LF line breaks, independent of the platform the extension is running on.
 */
export class LineBuffer {

    private buffer: string = '';
    private eventListeners: Array<((data: string) => void)> = [];

    public on( callback: (data: string) => void ) {
        this.eventListeners.push( callback );
    }

    public addData( data: string ) {
        let start: number = 0;
        let end: number = 0;

        if ( this.buffer.length ) {
            data = this.buffer + data;
            this.buffer = '';
        }

        while ( ( end = data.indexOf( '\n', start ) ) !== -1 ) {
            let lineEnd = end > start && data[end - 1] === '\r' ? end - 1 : end;
            this.onEvent( data.substring( start, lineEnd ) );
            start = end + 1;
        }

        if ( start < data.length ) {
            this.buffer = data.substring( start );
        }
    }

    public clear(): void {
        this.buffer = '';
    }

    public getPendingData(): string {
        return this.buffer;
    }

    private onEvent( data: string ) {
        for ( let callback of this.eventListeners ) {
            callback( data );
        }
    }

}

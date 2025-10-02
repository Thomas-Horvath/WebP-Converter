export { };
declare global {
    interface Window {
        api: {
            selectInputFiles: () => Promise<string[]>;
            selectOutput: () => Promise<string | null>;
            convert: (payload: {
                inputPaths: string[];
                outputPath: string;
                width?: number | null;
                height?: number | null;
            }) => Promise<{
                success: boolean;
                converted?: number;
                failed?: number;
                total?: number;
                error?: string;
            }>;
        };
    }

}
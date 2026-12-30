export function NormalizeImageUrl(url: string): string {
    var normalizedUrl = url;

    try
    {
        if (!url || !url.trim()) {
            throw new Error("Image URL cannot be empty.");
        }

        var parsedUrl: URL;
        parsedUrl = new URL(url.trim());

        if (parsedUrl.hostname === "dropbox.com" ||
            parsedUrl.hostname === "www.dropbox.com") {

            if (parsedUrl.searchParams.get("dl") === "0") {
                parsedUrl.searchParams.delete("dl");
                parsedUrl.searchParams.set("raw", "1");
            }
        }

        return parsedUrl.toString();
    }
    catch (error)
    {
        console.error(error);
        normalizedUrl = url;
    }

    return normalizedUrl;
}
export class CommentModerator {
  static moderate(content: string): string {
    const forbidden = [/mala palabra/gi, /spam/gi, /ofensivo/gi];
    let moderated = content;
    
    forbidden.forEach((regex) => {
      moderated = moderated.replace(regex, "***");
    });
    
    return moderated;
  }
}
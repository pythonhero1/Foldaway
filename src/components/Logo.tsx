/** A red card standing on its fold, with an awning across it. */
export const Mark = ({ className = "size-9" }: { className?: string }) => <svg viewBox="4 12 56 42" aria-hidden="true" className={className}><path d="M8 46l24 6V24L8 14z" fill="#d42714" /><path d="M56 46l-24 6V24l24-10z" fill="#ff4a35" /><path d="M8 26l24 9v7L8 34zM56 26l-24 9v7l24-8z" fill="#fffaf0" /></svg>;
export const Logo = () => <span className="cut flex items-center gap-2.5 text-[1.75rem]"><Mark />Foldaway</span>;

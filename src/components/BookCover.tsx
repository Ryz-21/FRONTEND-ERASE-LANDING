import type { BookTone } from '../models/book.model';

interface BookCoverProps {
  title: string;
  author: string;
  tone?: BookTone;
  className?: string;
}

export function BookCover({ title, author, tone = 'red', className = '' }: BookCoverProps) {
  return (
    <div className={`book book--${tone} ${className}`.trim()}>
      <div className="book__head">
        <span className="book__title">{title}</span>
        <span className="book__rule" aria-hidden="true" />
      </div>
      <span className="book__mark" aria-hidden="true">
        É
      </span>
      <span className="book__author">{author}</span>
    </div>
  );
}

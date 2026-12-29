import './StoryContent.scss';
import type { StoryBlock } from '../../../../../../data/types';

type StoryContentProps = {
  story: StoryBlock[];
  className?: string;
};

const StoryContent = ({ className, story }: StoryContentProps) => {
  // Decide qué elemento HTML renderizar según el tipo de bloque.
  const renderStoryBlock = (item: StoryBlock, index: number) => {
    switch (item.type) {
      case 'paragraph':
        return (
          <p key={index} className="story-content__paragraph">
            {item.text}
          </p>
        );

      case 'highlight':
        return (
          <p
            key={index}
            className="story-content__paragraph story-content__highlight"
          >
            {item.text}
          </p>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`story-content ${className ?? ''}`}>
      {/* Recorre los bloques de texto y renderiza cada uno según su tipo. */}
      {story.map((item, index) => renderStoryBlock(item, index))}
    </div>
  );
};

export default StoryContent;

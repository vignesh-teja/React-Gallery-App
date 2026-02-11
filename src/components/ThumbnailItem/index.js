// Write your code here.
import './index.css'

const ThumbnailItem = props => {
  const {thumbnailDetails, onThumbanailImgClick, isActive} = props
  const {thumbnailUrl, thumbnailAltText, id} = thumbnailDetails
  const onBtnClick = () => {
    onThumbanailImgClick(id)
  }

  const opacityClassName = isActive ? 'thumbnail-image' : ''

  return (
    <li>
      <button type="button" onClick={onBtnClick}>
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={`normal-image ${opacityClassName}`}
        />
      </button>
    </li>
  )
}
export default ThumbnailItem

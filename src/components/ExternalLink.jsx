const openInNewTab = (url) => {
  const newWindow = window.open(url, '_blank', 'noopener,noreferrer')
  if (newWindow) {
    newWindow.opener = null
    return true
  }

  return false
}

const copyLinkToClipboard = async (url) => {
  if (!navigator.clipboard?.writeText) {
    return false
  }

  await navigator.clipboard.writeText(url)
  return true
}

const ExternalLink = ({ href, children, className, title }) => {
  const handleClick = async (event) => {
    event.preventDefault()

    try {
      if (openInNewTab(href)) {
        return
      }

      const copied = await copyLinkToClipboard(href)
      if (copied) {
        window.alert('Extension link copied. Paste it into your browser to open it.')
        return
      }

      window.alert('Unable to open the extension link in this app. Please copy and open it in your browser.')
    } catch (error) {
      console.error('Unable to open external link:', error)
      window.alert('Unable to open the extension link in this app. Please open it in your browser.')
    }
  }

  return (
    <a className={className} href={href} onClick={handleClick} rel="noopener noreferrer" title={title}>
      {children}
    </a>
  )
}

export default ExternalLink

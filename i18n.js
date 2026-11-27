async function loadLanguage(language) {
  try {
    const response = await fetch(`./lang/${language}.json`);
    if (!response.ok) throw new Error(`Could not load ${language}`);
    return await response.json();
  } catch (error) {
    console.error('Language loading error:', error);
    return null;
  }
}


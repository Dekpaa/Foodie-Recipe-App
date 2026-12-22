import { useEffect, useState } from 'react';
import { BackHandler, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { categories, icon, recipes } from './data';

const empty = { name: '', image: null, ingredients: '', instructions: '' };

const Button = ({ title, onPress, color = '#e8622c' }) => (
  <Pressable style={[s.button, { backgroundColor: color }]} onPress={onPress}>
    <Text style={s.buttonText}>{title}</Text>
  </Pressable>
);

export default function App() {
  const [stack, setStack] = useState([{ name: 'home' }]);
  const [category, setCategory] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [mine, setMine] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const screen = stack[stack.length - 1];

  const go = (name, id) => setStack([...stack, { name, id }]);
  const back = () => setStack(stack.slice(0, -1));

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length === 1) return false;
      back();
      return true;
    });
    return () => sub.remove();
  }, [stack]);

  const all = [...recipes, ...mine];
  const toggle = id =>
    setFavorites(favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id]);

  const openForm = recipe => {
    setForm(recipe || empty);
    setError('');
    go('form');
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (!result.canceled) setForm(f => ({ ...f, image: result.assets[0].uri }));
  };

  const save = () => {
    if (!form.name.trim() || !form.ingredients.trim() || !form.instructions.trim()) {
      setError('Please fill in the name, ingredients and instructions.');
      return;
    }
    if (form.id) setMine(mine.map(r => (r.id === form.id ? form : r)));
    else setMine([...mine, { ...form, id: 'my-' + Date.now() }]);
    back();
  };

  const remove = id => {
    setMine(mine.filter(r => r.id !== id));
    setFavorites(favorites.filter(f => f !== id));
  };

  const card = (r, own) => (
    <View key={r.id} style={s.card}>
      <Pressable onPress={() => go('detail', r.id)}>
        {r.image && <Image source={{ uri: r.image }} style={s.image} />}
        <Text style={s.title}>{r.name}</Text>
      </Pressable>
      <Pressable onPress={() => toggle(r.id)} accessibilityLabel="Favorite">
        <Text style={s.heart}>{favorites.includes(r.id) ? '❤️' : '🤍'}</Text>
      </Pressable>
      {own && (
        <View style={s.row}>
          <Button title="Edit" onPress={() => openForm(r)} />
          <Button title="Delete" color="#b3261e" onPress={() => remove(r.id)} />
        </View>
      )}
    </View>
  );

  const chip = (label, onPress, image) => (
    <Pressable key={label} style={[s.chip, category === label && s.active]} onPress={onPress}>
      {image && <Image source={{ uri: image }} style={s.chipImage} />}
      <Text>{label}</Text>
    </Pressable>
  );

  const field = (key, label, multiline) => (
    <View>
      <Text style={s.heading}>{label}</Text>
      <TextInput
        style={[s.input, multiline && s.multiline]}
        placeholder={label}
        multiline={multiline}
        value={form[key]}
        onChangeText={v => setForm({ ...form, [key]: v })}
      />
    </View>
  );

  let body;
  if (screen.name === 'home') {
    const shown = category ? recipes.filter(r => r.category === category) : recipes;
    body = (
      <>
        <ScrollView horizontal style={s.bar}>
          {chip('❤️ Favorites', () => go('favorites'))}
          {chip('🍳 My Food', () => go('mine'))}
          {chip('All', () => setCategory(null))}
          {categories.map(c => chip(c, () => setCategory(c), icon(c)))}
        </ScrollView>
        <Text style={s.heading}>{category || 'All'} recipes</Text>
        {shown.map(r => card(r))}
      </>
    );
  } else if (screen.name === 'detail') {
    const r = all.find(x => x.id === screen.id);
    body = r && (
      <View>
        {r.image && <Image source={{ uri: r.image }} style={s.image} />}
        <Text style={s.title}>{r.name}</Text>
        <Pressable onPress={() => toggle(r.id)} accessibilityLabel="Favorite">
          <Text style={s.heart}>{favorites.includes(r.id) ? '❤️' : '🤍'}</Text>
        </Pressable>
        {r.time && (
          <Text style={s.text}>
            Preparation time: {r.time}{'\n'}Servings: {r.servings}{'\n'}Calories: {r.calories}{'\n'}Difficulty: {r.difficulty}
          </Text>
        )}
        <Text style={s.heading}>Ingredients</Text>
        <Text style={s.text}>{r.ingredients}</Text>
        <Text style={s.heading}>Instructions</Text>
        <Text style={s.text}>{r.instructions}</Text>
      </View>
    );
  } else if (screen.name === 'favorites') {
    const list = all.filter(r => favorites.includes(r.id));
    body = (
      <>
        <Text style={s.heading}>Favorites</Text>
        {list.length ? list.map(r => card(r)) : <Text>Tap a heart to save a recipe here.</Text>}
      </>
    );
  } else if (screen.name === 'mine') {
    body = (
      <>
        <Text style={s.heading}>My Recipes</Text>
        <Button title="Add New Recipe" onPress={() => openForm()} />
        {mine.map(r => card(r, true))}
      </>
    );
  } else {
    body = (
      <>
        {field('name', 'Recipe name')}
        <Text style={s.heading}>Image upload</Text>
        {form.image && <Image source={{ uri: form.image }} style={s.image} />}
        <Button title="Upload Image" onPress={pickImage} />
        {field('ingredients', 'Ingredients list', true)}
        {field('instructions', 'Step-by-step instructions', true)}
        {!!error && <Text style={s.error}>{error}</Text>}
        <Button title="Save Recipe" onPress={save} />
      </>
    );
  }

  return (
    <View style={s.app}>
      <View style={s.row}>
        {stack.length > 1 && <Button title="← Back" onPress={back} />}
        <Text style={s.logo}>Foodie</Text>
      </View>
      <ScrollView key={screen.name} keyboardShouldPersistTaps="handled">{body}</ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  app: { flex: 1, backgroundColor: '#fff8f3', paddingTop: 45, paddingHorizontal: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: { fontSize: 28, fontWeight: 'bold', color: '#e8622c' },
  bar: { flexGrow: 0, marginVertical: 10 },
  chip: { alignItems: 'center', justifyContent: 'center', padding: 10, marginRight: 8, borderRadius: 12, backgroundColor: '#fff' },
  active: { backgroundColor: '#ffd9c4' },
  chipImage: { width: 60, height: 40 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 12, marginVertical: 6 },
  image: { width: '100%', height: 180, resizeMode: 'contain' },
  title: { fontSize: 20, fontWeight: 'bold' },
  heading: { fontSize: 18, fontWeight: 'bold', marginTop: 14, marginBottom: 6 },
  text: { fontSize: 16, lineHeight: 24 },
  heart: { fontSize: 28 },
  button: { padding: 10, borderRadius: 8, marginVertical: 6, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, backgroundColor: '#fff' },
  multiline: { minHeight: 100, textAlignVertical: 'top' },
  error: { color: '#b3261e', marginTop: 8 },
});

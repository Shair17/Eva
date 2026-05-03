import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppStackParams } from '../../navigation/AppNavigation';
import { NativeBottomTabScreenProps } from '@react-navigation/bottom-tabs/unstable';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useAuth } from '../../providers/AuthProvider';
import { FileObject } from '@supabase/storage-js';
import { supabase } from '../../lib/supabase';
import * as ImagePicker from 'react-native-image-picker';
import { decode } from 'base64-arraybuffer';
import { ImageItem } from '../../components/ImageItem';

type Props = NativeBottomTabScreenProps<AppStackParams, 'ProgrammingTab'>;

export function ProgrammingTab(props: Props) {
  const { user } = useAuth();
  const [files, setFiles] = useState<FileObject[]>([]);

  const loadImages = async () => {
    const { data } = await supabase.storage.from('Eva').list(user!.id);
    if (data) {
      setFiles(data);
    }
  };

  const onSelectImage = async () => {
    const options: ImagePicker.ImageLibraryOptions = {
      mediaType: 'photo',
      includeBase64: true,
    };

    const result = await ImagePicker.launchImageLibrary(options);

    if (!result.didCancel) {
      const img = result.assets?.[0];
      if (!img) return;

      const filePath = `${user!.id}/${new Date().getTime()}.${
        img.type?.includes('image') ? 'png' : 'mp4'
      }`;
      const contentType = img.type?.includes('image')
        ? 'image/png'
        : 'video/mp4';

      await supabase.storage
        .from('Eva')
        .upload(filePath, decode(img.base64!), { contentType });

      loadImages();
    }
  };

  const onRemoveImage = async (item: FileObject, listIndex: number) => {
    supabase.storage.from('Eva').remove([`${user!.id}/${item.name}`]);
    const newFiles = [...files];
    newFiles.splice(listIndex, 1);
    setFiles(newFiles);
  };

  useEffect(() => {
    if (!user) return;

    loadImages();
  }, [user]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido, {user?.email}!</Text>
      <ScrollView>
        {files.map((item, index) => (
          <ImageItem
            key={item.id}
            item={item}
            userId={user!.id}
            onRemoveImage={() => onRemoveImage(item, index)}
          />
        ))}
      </ScrollView>

      <TouchableOpacity onPress={onSelectImage} style={styles.fab}>
        <Ionicons name="camera-outline" size={30} color={'#fff'} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 14,
    marginBottom: 10,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  fab: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: 70,
    position: 'absolute',
    bottom: 40,
    right: 30,
    height: 70,
    backgroundColor: '#2b825b',
    borderRadius: 100,
  },
});

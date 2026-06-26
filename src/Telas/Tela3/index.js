import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  SafeAreaView,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function Configuracoes({ navigation }) {
  const [telaAtual, setTelaAtual] = useState('configuracoes');

  // Função para navegar entre telas
  const navegarPara = (tela) => {
    setTelaAtual(tela);
  };

  // Função para voltar
  const voltar = () => {
    setTelaAtual('configuracoes');
  };

  // Tela de Configurações Principal
  const TelaConfiguracoes = () => {
    const opcoes = [
      {
        id: 1,
        nome: 'Conta',
        icon: 'person',
        acao: () => navegarPara('conta'),
      },
      {
        id: 2,
        nome: 'Aparência',
        icon: 'palette',
        acao: () => navegarPara('aparencia'),
      },
      {
        id: 3,
        nome: 'Idioma',
        icon: 'language',
        acao: () => navegarPara('idioma'),
      },
      {
        id: 4,
        nome: 'Dúvidas frequentes(FAQ)',
        icon: 'help',
        acao: () => navegarPara('faq'),
      },
      {
        id: 5,
        nome: 'Sobre nós',
        icon: 'info',
        acao: () => navegarPara('sobre'),
      },
      {
        id: 6,
        nome: 'Protese',
        icon: 'settings',
        acao: () => navegarPara('protese'),
      },
    ];

    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Configurações</Text>

        <View style={styles.profileCard}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/150' }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.name}>Editar Nome </Text>
            <Text style={styles.email}>Editar Email</Text>
            <Text style={styles.foto}>Alterar foto</Text>
            <Text style={styles.email}>Editar Email</Text>
            <View style={styles.idBox}>
              <Text style={styles.idText}>ID do usuário: #L345678</Text>
            </View>
          </View>
        </View>

        {opcoes.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.button}
            onPress={item.acao}
          >
            <Icon name={item.icon} size={22} color="#7C8CFF" />
            <Text style={styles.buttonText}>{item.nome}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  // Tela de Conta
  const TelaConta = () => (
    <SafeAreaView style={styles.telaContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={voltar} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Conta</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.telaContent}>
        <View style={styles.profileCard}>
          <Image
             source={require('../../../assets/louisss.jpeg')}
            style={styles.avatarGrande}
          />
          <Text style={styles.name}>Luiz Augusto</Text>
          <Text style={styles.email}>louisguto@gmail.com</Text>
          <View style={styles.idBox}>
            <Text style={styles.idText}>ID do usuário: #L345678</Text>
          </View>
        </View>
        <View style={styles.infoItem}>
          <Icon name="phone" size={24} color="#7C8CFF" />
          <Text style={styles.infoText}>Editar nome</Text>
        </View>
        <View style={styles.infoItem}>
          <Icon name="calendar-today" size={24} color="#7C8CFF" />
          <Text style={styles.infoText}>Editar email</Text>
        </View>
         <View style={styles.infoItem}>
          <Icon name="calendar-today" size={24} color="#7C8CFF" />
          <Text style={styles.infoText}>Alterar foto de Perfil</Text>
        </View>
         <View style={styles.infoItem}>
          <Icon name="calendar-today" size={24} color="#7C8CFF" />
          <Text style={styles.infoText}>Alterar senha</Text>
        </View>
        <TouchableOpacity style={styles.buttonEditar}>
          <Text style={styles.buttonEditarText}>Editar Perfil</Text>
        </TouchableOpacity>
          <TouchableOpacity style={styles.buttonExcluir}>
          <Text style={styles.buttonEditarText}>Excluir Perfil</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  // Tela de Aparência
  const TelaAparencia = () => (
    <SafeAreaView style={styles.telaContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={voltar} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Aparência</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.telaContent}>
        <Text style={styles.telaSubtitulo}>Tema</Text>
        <TouchableOpacity style={styles.opcaoItem}>
          <Icon name="brightness-4" size={24} color="#7C8CFF" />
          <Text style={styles.opcaoText}>Claro</Text>
          <Icon name="check-circle" size={24} color="#4CAF50" style={styles.checkIcon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.opcaoItem}>
          <Icon name="brightness-2" size={24} color="#7C8CFF" />
          <Text style={styles.opcaoText}>Escuro</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.opcaoItem}>
          <Icon name="brightness-auto" size={24} color="#7C8CFF" />
          <Text style={styles.opcaoText}>Sistema</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  // Tela de Idioma
  const TelaIdioma = () => (
    <SafeAreaView style={styles.telaContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={voltar} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Idioma</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.telaContent}>
        <TouchableOpacity style={styles.opcaoItem}>
          <Text style={styles.opcaoText}>Português (Brasil)</Text>
          <Icon name="check-circle" size={24} color="#4CAF50" style={styles.checkIcon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.opcaoItem}>
          <Text style={styles.opcaoText}>English (US)</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.opcaoItem}>
          <Text style={styles.opcaoText}>Español</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  // Tela de FAQ
  const TelaFAQ = () => (
    <SafeAreaView style={styles.telaContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={voltar} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Dúvidas Frequentes</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView style={styles.telaContent}>
        <View style={styles.faqItem}>
          <Text style={styles.faqPergunta}>Como faço para cadastrar uma prótese?</Text>
          <Text style={styles.faqResposta}>Acesse o menu "Prótese" e clique em "Adicionar nova prótese".</Text>
        </View>
        <View style={styles.faqItem}>
          <Text style={styles.faqPergunta}>Como alterar minha senha?</Text>
          <Text style={styles.faqResposta}>Vá em "Conta" e selecione "Alterar senha".</Text>
        </View>
        <View style={styles.faqItem}>
          <Text style={styles.faqPergunta}>O app é gratuito?</Text>
          <Text style={styles.faqResposta}>Sim, o aplicativo é totalmente gratuito.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );

  // Tela de Sobre Nós
  const TelaSobre = () => (
    <SafeAreaView style={styles.telaContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={voltar} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sobre Nós</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.telaContent}>
        <View style={styles.sobreContainer}>
          <Icon name="info" size={60} color="#7C8CFF" />
          <Text style={styles.sobreTitulo}>App de Próteses</Text>
          <Text style={styles.sobreTexto}>
            Versão 1.0.0
          </Text>
          <Text style={styles.sobreTexto}>
            Desenvolvido para facilitar o gerenciamento de próteses.
          </Text>
          <Text style={styles.sobreTexto}>
            © 2024 Todos os direitos reservados.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );

  // Tela de Prótese
  const TelaProtese = () => (
    <SafeAreaView style={styles.telaContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={voltar} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Prótese</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.telaContent}>
        <TouchableOpacity style={styles.proteseCard}>
          <Icon name="settings" size={30} color="#7C8CFF" />
          <Text style={styles.proteseNome}>Prótese 1 - Braço</Text>
          <Text style={styles.proteseStatus}>Status: Ativo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.proteseCard}>
          <Icon name="settings" size={30} color="#7C8CFF" />
          <Text style={styles.proteseNome}>Prótese 2 - Perna</Text>
          <Text style={styles.proteseStatus}>Status: Inativo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonAdicionar}>
          <Icon name="add" size={24} color="#fff" />
          <Text style={styles.buttonAdicionarText}>Adicionar Prótese</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  // Renderização condicional
  const renderizarTela = () => {
    switch (telaAtual) {
      case 'configuracoes':
        return <TelaConfiguracoes />;
      case 'conta':
        return <TelaConta />;
      case 'aparencia':
        return <TelaAparencia />;
      case 'idioma':
        return <TelaIdioma />;
      case 'faq':
        return <TelaFAQ />;
      case 'sobre':
        return <TelaSobre />;
      case 'protese':
        return <TelaProtese />;
      default:
        return <TelaConfiguracoes />;
    }
  };

  return renderizarTela();
}

const styles = StyleSheet.create({
  // Estilos da tela principal
  container: {
    flex: 1,
    backgroundColor: '#9AA8BE',
    padding: 15,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 10,
  },
  profileCard: {
    backgroundColor: '#1E2F6D',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 10,
  },
  name: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  email: {
    color: '#AFC3FF',
    fontSize: 12,
  },
  foto: {
     color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  idBox: {
    backgroundColor: '#3147A5',
    padding: 5,
    borderRadius: 8,
    marginTop: 5,
  },
  idText: {
    color: '#fff',
    fontSize: 11,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2E3F80',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    marginLeft: 10,
  },

  // Estilos das telas secundárias
  telaContainer: {
    flex: 1,
    backgroundColor: '#9AA8BE',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#1E2F6D',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  telaContent: {
    flex: 1,
    padding: 15,
  },
  avatarGrande: {
    width: 50,
    height: 50,
    borderRadius: 50,
    marginBottom: 10,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2E3F80',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  infoText: {
    color: '#fff',
    fontSize: 15,
    marginLeft: 10,
  },
  buttonEditar: {
    backgroundColor: '#7C8CFF',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonExcluir: {
    backgroundColor: '#ff0000ff',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonEditarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  telaSubtitulo: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  opcaoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2E3F80',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  opcaoText: {
    color: '#fff',
    fontSize: 15,
    marginLeft: 10,
    flex: 1,
  },
  checkIcon: {
    marginLeft: 'auto',
  },
  faqItem: {
    backgroundColor: '#2E3F80',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  faqPergunta: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  faqResposta: {
    color: '#AFC3FF',
    fontSize: 14,
  },
  sobreContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  sobreTitulo: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 15,
  },
  sobreTexto: {
    color: '#AFC3FF',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 5,
  },
  proteseCard: {
    backgroundColor: '#2E3F80',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  proteseNome: {
    color: '#fff',
    fontSize: 15,
    marginLeft: 10,
    flex: 1,
  },
  proteseStatus: {
    color: '#AFC3FF',
    fontSize: 12,
  },
  buttonAdicionar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#7C8CFF',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonAdicionarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});
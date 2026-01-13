---
title: 架构选择：单体、模块化与微服务
date: 2024-01-15
tags: [架构设计, 单体, 微服务, 模块化]
description: 结合团队规模、业务复杂度与交付节奏，对比三种后端架构的优缺点与演进路径。
---

# 屏蔽词系统
<div class="article-header">
  <div class="article-meta">
    <span class="article-tag">架构设计</span>
    <span>📅 2024-01-15</span>
    <span>👀 2.9k</span>
    <span>⏱️ 10 分钟阅读</span>
  </div>
</div>

本系统是一个能够自由选择是否进入绿色屏蔽功能的系统，进入绿色屏蔽系统后会将用户输入的文本中的敏感词汇进行屏蔽处理后输出，同时实现将屏蔽词使用本地文件中进行持久化存储，使用的技术主要为正则表达式，输入输出文件流等技术
> PS：本系统中使用较多正则表达式，需要对正则表达式有一定阅读能力
##  一、实现判断进入不同功能的逻辑

通过while死循环来保证能够进入系统后能够始终在系统中，通过输入选择的功能符来进入不同的功能（这个地方后知后觉应该使用String来接受不同的标识符，由于输入的标识符若不为int类型可能会报错）

```java
while (true){
            System.out.println("请选择你要进入的模式");
            System.out.println("1、绿色纯净模式");
            System.out.println("2、普通模式");
            System.out.println("3、屏蔽词管理");
            System.out.println("4、退出");
            int mod = in.nextInt();
            if(mod == 1){
                System.out.println("欢迎进入绿色纯净模式");
                while(true){
                    System.out.println("1、输入");
                    System.out.println("2、退出");
                    int mode = in.nextInt();
                    if (mode == 1){
                    } else if (mode == 2) {
                        break;
                    } else {
                        System.out.println("暂无您选择的模式");
                    }
                }
            } else if (mod == 2) {
                System.out.println("您已进入普通模式");
            } else if (mod == 3) {
                    while(true){
                    System.out.println("请选择你的操作");
                    System.out.println("1、查看当前屏蔽词");
                    System.out.println("2、修改屏蔽词");
                    System.out.println("3、增加屏蔽词");
                    System.out.println("4、退出");
                    int mode = in.nextInt();
                    if(mode == 1){
                    } else if (mode == 2) {
                    } else if (mode == 3) {
               		} else if (mode == 4) {
                        System.out.println("退出成功");
                        break;
                    } else {
                        System.out.println("暂无您选择的模式");
                    }
                    } else {
                        System.out.println("暂无您选择的模式");
                    }
                }
            } else if (mod == 4) {
                return;
            }else{
                System.out.println("输入错误，暂无此种模式，iwei工作室正在全力开发中");
            }
        }
```

## 二、实现无绿色模式下的输出

```java
else if (mod == 2) {
                System.out.println("您已进入普通模式");
                while(true){
                    System.out.println("1、输入");
                    System.out.println("2、退出");
                    int mode = in.nextInt();
                    if (mode == 1){
                        System.out.println("请输入内容");
                        String s = in.next();
                        System.out.println(s);
                    } else if (mode == 2) {
                        break;
                    } else {
                        System.out.println("暂无您选择的模式");
                    }
                }
            }
```



## 三、实现绿色功能下的输出（核心功能）
常规情况下屏蔽词功能主要有三种实现逻辑三种，正则表达式匹配，哈希map键值匹配，DFA树形匹配，这里采用正则表达式匹配
> 为了实现能够中文屏蔽词和英文屏蔽词规则不一致的问题，将中文屏蔽词和英文屏蔽词分开处理，同时通过Map的形式来存储屏蔽词出现的次数


```java
            if(mod == 1){
                System.out.println("欢迎进入绿色纯净模式");
                while(true){
                    System.out.println("1、输入");
                    System.out.println("2、退出");
                    int mode = in.nextInt();
                    if (mode == 1){
                        System.out.println("请输入内容");
                        String s = in.next();
                        //核心屏蔽词功能
                        //1、正则表达式匹配
                        //2、哈希map键值匹配
                        //3、DFA树形匹配
                        for (String word : words) {
                            map.put(word, 0);
                        }
                        //无法解决单词匹配问题
                        for(String word : chineseWord){
                            System.out.println(word);
                            if(s.contains(word)){
                                int count = (s.length() - s.replaceAll(word, "").length()) / word.length();
                                s = s.replace(word,"**");
                                map.put(word, count);
                            }
                        }
                        for (String word : englishWord) {
                            System.out.println(word);
                            //"\\b"表示单词边界，匹配完整单词
                            int count = (s.length() - s.replaceAll("\\b" + Pattern.quote(word) + "\\b", "").length()) / word.length();
                            map.put(word, count);
                            s = s.replaceAll("\\b" + Pattern.quote(word) + "\\b", "**");
                        }
                        System.out.println(s);
                        System.out.println("下面是各个屏蔽词出现的次数");
                        for (Map.Entry<String, Integer> entry : map.entrySet()) {
                            System.out.println(entry.getKey() + ":  " + entry.getValue());
                        }
                        in.nextLine();

```



## 四、实现屏蔽词动态管理功能（选择使用本地文件存储）

> 这里存储逻辑将中文和英文屏蔽词都存储在一个文件中，在读取的时候会按照中文和英文的正则逻辑来进行匹配判断是否为中文屏蔽词或者英文屏蔽词，同时实现对文件中的屏蔽词来进行动态管理。
```java
while(true){
                    System.out.println("请选择你的操作");
                    System.out.println("1、查看当前屏蔽词");
                    System.out.println("2、修改屏蔽词");
                    System.out.println("3、增加屏蔽词");
                    System.out.println("4、退出");
                    int mode = in.nextInt();
                    if(mode == 1){
                        System.out.println(Arrays.toString(words));
//                        System.out.println(Arrays.toString(chineseWord));
//                        System.out.println(Arrays.toString(englishWord));
                    } else if (mode == 2) {
                        System.out.println(Arrays.toString(words));
//                        System.out.println(Arrays.toString(chineseWord));
//                        System.out.println(Arrays.toString(englishWord));
                        System.out.println("请选择你要删除的屏蔽词");
                        String amend = in.next();
                        String amendWord = mask.replace(amend,"");
                        //去掉删除关键词后的连续逗号
                        amendWord = amendWord.replaceAll(",\\s*,", ",");
                        mask = new String(amendWord);
                        //正则表达式去掉开头和结尾的逗号
                        mask = mask.replaceAll("^,|,$", "");
                        try (FileWriter writer = new FileWriter(filePath)) {
                            writer.write(mask);
                        } catch (IOException e) {
                            e.printStackTrace();
                        }
                        br = new BufferedReader(new FileReader(filePath));
                        mask = br.readLine();
                        englishWords = extractWords(mask, "[a-zA-Z]+");
                        chineseWords = extractWords(mask, "[\\u4e00-\\u9fa5]+");
                        chineseStr = ",";
                        englishStr = ",";
                        for(String str : chineseWords){
                            chineseStr=chineseStr+","+str;
                        }
                        for(String str : englishWords){
                            englishStr=englishStr+","+str;
                        }
                        chineseStr=chineseStr.replaceAll(",\\s*,", "");
                        englishStr=englishStr.replaceAll(",\\s*,", "");
                        chineseWord = chineseStr.split(",");
                        englishWord = englishStr.split(",");
                        mergedList = new ArrayList<>();
                        mergedList.addAll(Arrays.asList(chineseWord));
                        mergedList.addAll(Arrays.asList(englishWord));

                        // 转换回数组
                         words = mergedList.toArray(new String[0]);

                        br.close();
//                        words = mask.split(",");
                    } else if (mode == 3) {
                        System.out.println("请输入你要增加的修饰词");
                        String addWord = in.next();
                        addWord = addWord.trim();
                        mask+=(","+addWord);
                        //去掉连续逗号
                        mask = mask.replaceAll(",\\s*,", ",");
                        //正则表达式去掉开头和结尾的逗号
                        mask = mask.replaceAll("^,|,$", "");
                        try (FileWriter writer = new FileWriter(filePath)) {
                            writer.write(mask);
                        } catch (IOException e) {
                            e.printStackTrace();
                        }

//                        words = mask.split(",");
                        br = new BufferedReader(new FileReader(filePath));
                        mask = br.readLine();
                        englishWords = extractWords(mask, "[a-zA-Z]+");
                        chineseWords = extractWords(mask, "[\\u4e00-\\u9fa5]+");
                        chineseStr = ",";
                        englishStr = ",";
                        for(String str : chineseWords){
                            chineseStr=chineseStr+","+str;
                        }
                        for(String str : englishWords){
                            englishStr=englishStr+","+str;
                        }
                        chineseStr=chineseStr.replaceAll(",\\s*,", "");
                        englishStr=englishStr.replaceAll(",\\s*,", "");
                        chineseWord = chineseStr.split(",");
                        englishWord = englishStr.split(",");
                        mergedList = new ArrayList<>();
                        mergedList.addAll(Arrays.asList(chineseWord));
                        mergedList.addAll(Arrays.asList(englishWord));

                        // 转换回数组
                        words = mergedList.toArray(new String[0]);

                        br.close();


```


<style scoped>
.article-header {
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
  padding-bottom: 0.25rem;
  border-bottom: 1px solid #f0f0f0;
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 26px;
  font-size: 14px;
  color: #666;
  flex-wrap: wrap;
  row-gap: 12px;
}

.article-meta span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.article-tag {
  background: linear-gradient(135deg, #4285f4 0%, #34a853 100%);
  color: white;
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

th, td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #f0f0f0;
}

th {
  background: #f8f9fa;
  font-weight: 600;
  color: #333;
}

tr:hover {
  background: #f8f9fa;
}

code {
  /*background: rgba(66, 133, 244, 0.1);*/
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.9em;
}

blockquote {
  margin: 0.25rem 0 0.5rem;
  padding-left: 0.75rem;
  border-left: 2px solid #4285f4;
  color: #555;
}

pre {
  /*background: #f8f9fa;*/
  border-radius: 8px;
  padding: 1rem;
  overflow-x: auto;
  /*border-left: 4px solid #4285f4;*/
}
</style>
